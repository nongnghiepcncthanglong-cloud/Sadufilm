# SADUFILM — Kế hoạch MVP

1. Nền tảng: Next.js App Router, PostgreSQL/Prisma, Auth.js credentials và RBAC.
2. Nội dung: phim, thể loại, mùa/tập, asset media, lịch sử xem và yêu thích.
3. Media: local storage mặc định; mỗi video đưa vào hàng đợi FFmpeg tạo thumbnail/HLS.
4. Vận hành: web, PostgreSQL và worker tách riêng qua Docker Compose; media/database ở persistent volumes.
5. Nâng cấp tiếp theo: tus/resumable frontend, presigned multipart R2, rate limiter Redis và bộ kiểm thử E2E.

## Luồng media

Upload → kiểm tra MIME/kích thước → lưu ngoài DB → hàng đợi → FFmpeg → HLS + thumbnail → READY → phát qua route có kiểm quyền.
