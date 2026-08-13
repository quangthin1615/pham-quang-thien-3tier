---
title: "Mục tiêu đề tài"
weight: 1
---
Đề tài xây dựng và kiểm thử một kiến trúc mạng 3 tầng (3-Tier: Web – App – Database) có khả năng chịu lỗi cao trên nền tảng Amazon Web Services, triển khai tại region Sydney (ap-southeast-2). Mục tiêu chính gồm:

Thiết kế VPC với 4 subnet (2 Public, 2 Private) trải đều trên 2 Availability Zone để loại bỏ điểm lỗi đơn (Single Point of Failure).

Sử dụng Application Load Balancer và Auto Scaling Group để tự động cân bằng tải và tự phục hồi khi EC2 gặp sự cố.

Cách ly tầng ứng dụng và tầng dữ liệu khỏi Internet, chỉ cho phép truy cập gián tiếp qua NAT Gateway và truy cập nội bộ qua Security Group.

Kiểm thử thực tế khả năng chịu lỗi bằng cách chủ động gây lỗi và quan sát hệ thống tự phục hồi.