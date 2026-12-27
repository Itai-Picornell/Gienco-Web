terraform {
  required_version = "~> 1.17"

  # The landing zone repository creates this bucket.
  backend "s3" {
    bucket       = "itaipicornell-gienco-tfstate"
    key          = "web/terraform.tfstate"
    region       = "eu-south-2"
    use_lockfile = true
  }

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}
