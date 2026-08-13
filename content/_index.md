---
title: "Internship Report"
---

# INTERNSHIP REPORT

## Student Information

- **Full Name:** Phạm Quang Thiện
- **Phone Number:** 0339631775
- **University:** [TRƯỜNG ĐẠI HỌC XÂY DỰNG HÀ NỘI](https://huce.edu.vn/)
- **English Name:** Hanoi University of Civil Engineering
- **Project:** Kiến trúc mạng 3-Tier HA trên AWS VPC
- **Region:** Asia Pacific (Sydney) — `ap-southeast-2`
- **Implementation Date:** 11/08/2026

## Project Overview

Báo cáo trình bày quá trình xây dựng và kiểm thử kiến trúc mạng 3 tầng (Web – App – Database) trên AWS VPC, triển khai trên 2 Availability Zone.

Kiến trúc sử dụng VPC `10.0.0.0/16`, 2 Public Subnet, 2 Private Subnet, Application Load Balancer, Auto Scaling Group, EC2, NAT Gateway và Amazon RDS MySQL.

> Nội dung kỹ thuật trong website được chuyển từ báo cáo 3-Tier AWS đã cung cấp.

## Architecture

**Web → App → Database**

- Web: Application Load Balancer ở Public Subnet.
- App: EC2 trong Private Subnet, được quản lý bởi Auto Scaling Group.
- Database: RDS MySQL trong Private Subnet.
- Network isolation: NAT Gateway riêng cho từng Availability Zone.

[Đọc toàn bộ Workshop →]({{< relref "workshop/01-muc-tieu" >}})
