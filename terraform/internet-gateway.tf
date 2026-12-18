resource "aws_internet_gateway" "gisex_igw" {
  vpc_id = aws_vpc.gisex_vpc.id

  tags = {
    Name = "gisex-internet-gateway"
  }
}
