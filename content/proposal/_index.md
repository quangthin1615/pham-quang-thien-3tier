---
title: "2. Proposal"
weight: 2
---

# Proposal

## Kiến trúc mạng 3-Tier HA trên AWS VPC

Mục tiêu của đề tài là xây dựng và kiểm thử kiến trúc mạng 3 tầng Web – App – Database có khả năng chịu lỗi cao trên AWS.

Các mục tiêu chính:

- Thiết kế VPC `10.0.0.0/16` với 4 subnet trên 2 Availability Zone.
- Sử dụng ALB và Auto Scaling Group để cân bằng tải và tự phục hồi App Server.
- Cách ly tầng ứng dụng và dữ liệu khỏi Internet.
- Kiểm thử khả năng chịu lỗi bằng cách chủ động dừng một EC2 và quan sát quá trình phục hồi.

> Proposal này được tổng hợp trực tiếp từ phần “Mục tiêu đề tài” và “Kiến trúc tổng thể” của báo cáo nguồn.
