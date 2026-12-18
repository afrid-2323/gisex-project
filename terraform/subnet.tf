resource "aws_subnet" "gisex_public_subnet" {
  vpc_id                  = aws_vpc.gisex_vpc.id
  cidr_block              = "10.20.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true

  tags = {
    Name = "gisex-public-subnet"
  }
}
