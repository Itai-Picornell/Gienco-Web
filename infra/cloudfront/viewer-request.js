// Runs in CloudFront before each request. Terraform publishes it.
// Each page has one address, the same one as in the canonical tag and the sitemap:
//   www.giencoband.com/about      -> 301 https://giencoband.com/about
//   /index.html                   -> 301 /
//   /about/ and /about/index.html -> 301 /about
// Inside, /about reads /about/index.html, the file that the build creates for each page.
var CANONICAL_HOST = 'giencoband.com';

function handler(event) {
    var request = event.request;
    var uri = request.uri;
    var host = request.headers.host ? request.headers.host.value : CANONICAL_HOST;

    var target = uri.replace(/\/index\.html$/, '/');
    if (target.length > 1) {
        target = target.replace(/\/+$/, '');
    }
    if (target === '') {
        target = '/';
    }

    if (host !== CANONICAL_HOST || target !== uri) {
        return redirect('https://' + CANONICAL_HOST + target + queryString(request.querystring));
    }

    if (uri === '/') {
        request.uri = '/index.html';
    } else if (uri.indexOf('.') === -1) {
        request.uri = uri + '/index.html';
    }
    return request;
}

function queryString(querystring) {
    var parts = [];
    for (var key in querystring) {
        var entry = querystring[key];
        var values = entry.multiValue ? entry.multiValue : [entry];
        for (var i = 0; i < values.length; i++) {
            parts.push(values[i].value === '' ? key : key + '=' + values[i].value);
        }
    }
    return parts.length ? '?' + parts.join('&') : '';
}

function redirect(location) {
    return {
        statusCode: 301,
        statusDescription: 'Moved Permanently',
        headers: {
            location: { value: location },
            'cache-control': { value: 'public, max-age=3600' },
        },
    };
}
