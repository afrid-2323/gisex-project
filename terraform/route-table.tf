resource "aws_route_table" "gisex_public_rt" {
  vpc_id = aws_vpc.gisex_vpc.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.gisex_igw.id
  }

  tags = {
    Name = "gisex-public-route-table"
  }
}

resource "aws_route_table_association" "gisex_public_association" {
  subnet_id      = aws_subnet.gisex_public_subnet.id
  route_table_id = aws_route_table.gisex_public_rt.id
}
