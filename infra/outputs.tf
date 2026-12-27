output "certificate_records" {
  description = "Records to add in Cloudflare, without its proxy, to prove that the domain is ours"
  value = {
    for option in aws_acm_certificate.site.domain_validation_options :
    option.resource_record_name => option.resource_record_value
  }
}

output "distribution_domain" {
  description = "Address that Cloudflare must point to"
  value       = aws_cloudfront_distribution.site.domain_name
}

output "distribution_id" {
  description = "Value for the AWS_CLOUDFRONT_ID secret in GitHub"
  value       = aws_cloudfront_distribution.site.id
}

output "github_deploy_role_arn" {
  description = "Value for the AWS_DEPLOY_ROLE_ARN secret in GitHub"
  value       = aws_iam_role.github_deploy.arn
}
