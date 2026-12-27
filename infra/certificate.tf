# CloudFront only accepts certificates from us-east-1. ACM renews this one without any work.
# The DNS of the domain is in Cloudflare, so the records of the output `certificate_records` are added there by hand.
resource "aws_acm_certificate" "site" {
  region = "us-east-1"

  domain_name               = "giencoband.com"
  subject_alternative_names = ["www.giencoband.com"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}
