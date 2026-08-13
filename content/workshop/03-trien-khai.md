---
title: "Triển khai chi tiết"
weight: 3
---
### 3.1. Chuẩn bị môi trường & thiết kế VPC

Tạo VPC với CIDR 10.0.0.0/16, sau đó tạo 4 subnet: public-subnet-2a, public-subnet-2b, private-subnet-2a, private-subnet-2b, phân bố đều trên 2 Availability Zone ap-southeast-2a và ap-southeast-2b.

{{< figure src="/images/image-2.png" title="Hình 2. VPC ha-3tier-vpc được tạo thành công (10.0.0.0/16)" >}}

{{< figure src="/images/image-3.png" title="Hình 3. 4 Subnet được tạo thành công trên 2 Availability Zone" >}}

### 3.2. Thiết lập kết nối mạng

Internet Gateway được tạo và gắn vào VPC để cung cấp lối ra Internet cho các Public Subnet.

{{< figure src="/images/image-4.png" title="Hình 4. Internet Gateway đã Attach thành công vào VPC" >}}

Route Table công cộng (public-rtb) được tạo với route 0.0.0.0/0 trỏ đến Internet Gateway, và associate với cả 2 Public Subnet.

{{< figure src="/images/image-5.png" title="Hình 5. Public Route Table associate với 2 Public Subnet" >}}

### 3.3. NAT Gateway cho Private Subnet (Zone Isolation)

Để đảm bảo tính chịu lỗi ở tầng mạng, mỗi Availability Zone được cấp một NAT Gateway riêng biệt (natgw-2a, natgw-2b), mỗi NAT gắn với 1 Elastic IP tĩnh.

{{< figure src="/images/image-6.png" title="Hình 6. 2 Elastic IP được cấp cho 2 NAT Gateway" >}}

{{< figure src="/images/image-7.png" title="Hình 7. NAT Gateway natgw-2a tạo thành công tại Public Subnet 2a" >}}

Mỗi Private Subnet có Route Table riêng, trỏ 0.0.0.0/0 về đúng NAT Gateway trong cùng Availability Zone — đây là điểm mấu chốt của thiết kế Zone Isolation: nếu 1 NAT Gateway gặp sự cố, chỉ EC2 trong AZ đó bị ảnh hưởng, EC2 ở AZ còn lại vẫn hoạt động bình thường.

{{< figure src="/images/image-8.png" title="Hình 8. Private Route Table associate đúng subnet và NAT Gateway theo từng AZ" >}}

### 3.4. Bảo mật & máy chủ ứng dụng (Security Group, EC2, Auto Scaling)

Security Group app-server-sg được tạo cho phép: HTTP (80) từ 0.0.0.0/0 và SSH (22) chỉ từ dải nội bộ 10.0.0.0/16 (qua EC2 Instance Connect Endpoint, không public SSH port).

{{< figure src="/images/image-9.png" title="Hình 9. Security Group app-server-sg với 2 inbound rule" >}}

Launch Template app-server-lt được tạo với Amazon Linux 2023, t3.micro, script cài đặt Apache HTTP Server tự động qua User Data.

{{< figure src="/images/image-10.png" title="Hình 10. Launch Template tạo thành công" >}}

User Data script được nhúng trực tiếp vào Launch Template, tự động thực thi khi mỗi instance mới khởi động. Script cài đặt Apache HTTP Server (httpd), khởi động service, bật tự động start khi reboot, và tạo trang index.html hiển thị hostname của instance — đây là cơ sở để ALB Health Check hoạt động và để xác minh load balancing trong quá trình kiểm thử.

{{< figure src="/images/image-11.png" title="Hình 10b. User Data script trong Launch Template: cài đặt Apache, khởi động service và tạo trang HTML hiển thị hostname instance" >}}

Auto Scaling Group app-server-asg được tạo với Desired = 2, Min = 2, Max = 4, trải trên 2 Private Subnet, kèm Application Load Balancer app-alb và Target Group app-tg.

{{< figure src="/images/image-12.png" title="Hình 11. Auto Scaling Group đạt trạng thái 2/2 Healthy" >}}

{{< figure src="/images/image-13.png" title="Hình 12. Application Load Balancer sau khi chuyển đúng sang Public Subnet" >}}

### 3.5. Cơ sở dữ liệu (RDS MySQL)

RDS MySQL (app-db, db.t4g.micro) được tạo trong DB Subnet Group gồm cả 2 Private Subnet, không public access, chỉ chấp nhận kết nối từ Security Group app-server-sg qua Security Group db-sg (port 3306).