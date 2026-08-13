---
title: "Dọn dẹp tài nguyên"
weight: 5
---
Sau khi hoàn tất triển khai và kiểm thử, cần xóa toàn bộ tài nguyên đã tạo để tránh phát sinh chi phí ngoài dự kiến, đặc biệt là NAT Gateway và RDS — hai dịch vụ tính phí theo giờ. Thứ tự xóa phải tuân theo chiều phụ thuộc ngược lại với thứ tự tạo, để tránh lỗi "resource is in use".

### 5.1.  Xóa RDS Database.   Vào RDS → Databases → app-db → Actions → Delete. Bỏ chọn "Create final snapshot" (nếu không cần lưu dữ liệu), tick "I acknowledge...", gõ delete me để xác nhận.

Bước 5.1 — kết quả thao tác

### 5.2.  Xóa Application Load Balancer.   Vào EC2 → Load Balancers → app-alb → Actions → Delete load balancer.

Bước 5.2 — kết quả thao tác

### 5.3.  Xóa Target Group.   Vào EC2 → Target Groups → app-tg → Actions → Delete.

Bước 5.3 — kết quả thao tác

### 5.4.  Xóa Auto Scaling Group.   Vào EC2 → Auto Scaling Groups → app-server-asg → Actions → Delete. Thao tác này sẽ tự động terminate cả 2 EC2 instance đang chạy.

Bước 5.4 — kết quả thao tác

### 5.5.  Xóa Launch Template.   Vào EC2 → Launch Templates → app-server-lt → Actions → Delete template.

Bước 5.5 — kết quả thao tác

### 5.6.  Xóa 2 NAT Gateway.   Vào VPC → NAT Gateways → chọn natgw-2a → Actions → Delete NAT gateway. Lặp lại cho natgw-2b. Quá trình xóa có thể mất vài phút.

Bước 5.6 — kết quả thao tác

### 5.7.  Giải phóng 2 Elastic IP.   Sau khi NAT Gateway đã xóa xong hoàn toàn, vào VPC → Elastic IPs → chọn từng EIP (eip-natgw-2a, eip-natgw-2b) → Actions → Release Elastic IP address.

Bước 5.7 — kết quả thao tác

### 5.8.  Xóa EC2 Instance Connect Endpoint.   Vào VPC → Endpoints → chọn ha-3tier-eice → Actions → Delete VPC endpoints.

Bước 5.8 — kết quả thao tác

### 5.9.  Xóa VPC.   Cuối cùng, vào VPC → Your VPCs → chọn ha-3tier-vpc → Actions → Delete VPC. Bước này sẽ tự động xóa kèm theo toàn bộ Subnet, Route Table, Internet Gateway và Security Group còn lại bên trong VPC.

Bước 5.9 — kết quả thao tác