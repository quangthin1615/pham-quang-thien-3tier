---
title: "Kết luận"
weight: 7
---
Đề tài đã triển khai thành công kiến trúc mạng 3-Tier chịu lỗi cao trên AWS VPC, đáp ứng đầy đủ các yêu cầu:

Hạ tầng mạng có độ dư thừa (redundancy) ở cả 2 Availability Zone, không có điểm lỗi đơn ở tầng NAT Gateway và tầng ứng dụng.

Tự động phát hiện và thay thế EC2 App Server bị lỗi thông qua Auto Scaling Group, đã được kiểm thử thực tế và xác nhận không gây downtime.

Cách ly bảo mật rõ ràng theo mô hình 3 tầng: Web (ALB, public) → App (EC2, private) → Data (RDS, private), mỗi tầng chỉ giao tiếp với tầng liền kề qua Security Group được cấu hình tối thiểu quyền cần thiết (least privilege).

Riêng tầng Database, do giới hạn của AWS Free Plan, chưa triển khai được Multi-AZ; đây là hạn chế duy nhất so với thiết kế đề xuất ban đầu và có thể khắc phục khi nâng cấp tài khoản.

Kiến trúc này có thể mở rộng thêm trong tương lai bằng cách bổ sung: RDS Multi-AZ, Amazon CloudFront + WAF ở tầng biên, Auto Scaling Policy dựa trên CPU/traffic thực tế, và CloudWatch Alarm để giám sát chủ động thay vì phát hiện lỗi thủ công.