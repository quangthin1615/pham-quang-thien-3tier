---
title: "Kiểm thử hệ thống"
weight: 4
---
Sau khi hoàn tất triển khai, 4 kịch bản kiểm thử được thực hiện để xác minh tính đúng đắn và khả năng chịu lỗi của kiến trúc. Bảng tổng hợp kết quả:

### 4.1. Bằng chứng kiểm thử chi tiết

{{< figure src="/images/image-14.png" title="Hình ảnh minh chứng được ghi lại tương ứng với từng bước của các kịch bản kiểm thử ở trên:" >}}

### 4.1.0  Xác minh ALB đang phân phối traffic (Load Balancing)

Trước khi thực hiện failover, tiến hành refresh trang ALB nhiều lần liên tiếp để xác minh ALB đang thực sự cân bằng tải giữa 2 instance ở 2 Availability Zone khác nhau. Kết quả cho thấy mỗi lần refresh, hostname trả về luân phiên giữa ip-10-0-2-215 (AZ ap-southeast-2b) và ip-10-0-3-196 (AZ ap-southeast-2a), chứng minh cả 2 instance đang được ALB sử dụng đồng thời.

{{< figure src="/images/image-15.png" title="Hình 13a–13b. ALB luân phiên trả về 2 hostname khác nhau: ip-10-0-2-215 (AZ-b) và ip-10-0-3-196 (AZ-a), xác nhận load balancing đang hoạt động đúng" >}}

### 4.1.1  Trạng thái ổn định trước kiểm thử

{{< figure src="/images/image-16.png" title="Hình 13. Target Group ở trạng thái 2/2 Healthy trước khi gây lỗi" >}}

### 4.1.2  Chủ động gây lỗi 1 EC2 App Server

{{< figure src="/images/image-17.png" title="Hình 14. Chủ động dừng (stop) 1 instance App Server" >}}

### 4.1.3  Quan sát Target Group trong lúc failover

{{< figure src="/images/image-18.png" title="Hình 15. Target Group ghi nhận 1 Healthy + 1 Draining/Initial" >}}

### 4.1.4  Hệ thống tự phục hồi

{{< figure src="/images/image-19.png" title="Hình 16–17. Auto Scaling Group tự thay thế instance lỗi, khôi phục về 2/2 Healthy" >}}

### 4.1.5  Kiểm tra NAT Gateway outbound

{{< figure src="/images/image-20.png" title="Hình 18. Kết quả curl ifconfig.me trả về đúng Elastic IP của NAT Gateway theo AZ" >}}

### 4.1.6  Xác minh Zone Isolation — Route Table AZ-a

{{< figure src="/images/image-21.png" title="Hình 19. private-rtb-2a trỏ đúng natgw-2a" >}}

### 4.1.7  Xác minh Zone Isolation — Route Table AZ-b

{{< figure src="/images/image-22.png" title="Hình 20. private-rtb-2b trỏ đúng natgw-2b" >}}

### 4.1.8  Kiểm tra kết nối 3 tầng App → Database

{{< figure src="/images/image-23.png" title="Hình 21. Kết nối MySQL thành công từ App Server đến RDS" >}}