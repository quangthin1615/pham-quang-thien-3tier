---
title: "Kiến trúc tổng thể"
weight: 2
---
Hệ thống gồm 1 VPC (10.0.0.0/16) chia thành 2 Availability Zone, mỗi AZ có 1 Public Subnet (chứa NAT Gateway) và 1 Private Subnet (chứa EC2 App Server). Application Load Balancer đặt ở 2 Public Subnet, phân phối traffic đến EC2 trong Auto Scaling Group ở Private Subnet. Cơ sở dữ liệu RDS MySQL đặt trong DB Subnet Group gồm cả 2 Private Subnet.

{{< figure src="/images/image-1.png" title="Hình 1. Sơ đồ kiến trúc mạng 3-Tier trên AWS VPC" >}}

### 2.1. Danh sách dịch vụ AWS sử dụng

Đề tài sử dụng tổng cộng 11 dịch vụ/thành phần AWS, vượt yêu cầu tối thiểu 3 dịch vụ: