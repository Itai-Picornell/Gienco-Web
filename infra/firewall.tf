locals {
  # Lists of attacks that AWS keeps up to date.
  managed_rules = {
    AWSManagedRulesAmazonIpReputationList = 1
    AWSManagedRulesCommonRuleSet          = 2
    AWSManagedRulesKnownBadInputsRuleSet  = 3
  }
}

# The Free plan allows five rules.
resource "aws_wafv2_web_acl" "site" {
  #checkov:skip=CKV2_AWS_31:The Free plan has no firewall logs. CloudWatch keeps the metrics and some requests.
  #checkov:skip=CKV_AWS_192:The Log4j rule is in KnownBadInputs. Checkov cannot read rules made in a loop.
  region      = "us-east-1"
  name        = "gienco-web"
  description = "Firewall of the Gienco website"
  scope       = "CLOUDFRONT"

  default_action {
    allow {}
  }

  rule {
    name     = "limit-requests-per-ip"
    priority = 0

    action {
      block {}
    }

    # Requests in five minutes. A visit needs about 15.
    statement {
      rate_based_statement {
        limit              = 2000
        aggregate_key_type = "IP"
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "limit-requests-per-ip"
      sampled_requests_enabled   = true
    }
  }

  dynamic "rule" {
    for_each = local.managed_rules

    content {
      name     = rule.key
      priority = rule.value

      override_action {
        none {}
      }

      statement {
        managed_rule_group_statement {
          vendor_name = "AWS"
          name        = rule.key
        }
      }

      visibility_config {
        cloudwatch_metrics_enabled = true
        metric_name                = rule.key
        sampled_requests_enabled   = true
      }
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "gienco-web"
    sampled_requests_enabled   = true
  }
}
