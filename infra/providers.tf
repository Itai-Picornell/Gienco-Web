# Credentials come from the AWS_PROFILE variable, never from the code.
provider "aws" {
  region = "eu-south-2"

  # Every resource gets these four tags.
  default_tags {
    tags = {
      Project     = "gienco"
      Environment = "prod"
      Owner       = "itai"
      ManagedBy   = "terraform"
    }
  }
}
