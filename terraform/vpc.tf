resource "aws_vpc" "gisex_vpc" {
  cidr_block           = "10.20.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "gisex-vpc"
  }
}
