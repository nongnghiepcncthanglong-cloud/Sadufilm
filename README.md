# SADUFILM

Nền tảng phim riêng tư, xây dựng theo MVP có pipeline video thật: upload local → worker FFmpeg → HLS/thumbnail.

## Khởi động bằng Docker Desktop

1. Sao chép `app/.env.example` thành `app/.env`, đặt `AUTH_SECRET` ngẫu nhiên.
2. Tại thư mục này chạy `docker compose up --build`.
3. Ở terminal khác chạy: `docker compose exec web npx prisma db push`.
4. Tạo quản trị viên: `docker compose exec web npm run db:seed-admin -- admin@example.com "mot-mat-khau-rat-dai"`.
5. Mở http://localhost:3000/signin, đăng nhập, rồi vào `/admin`.

## Ghi chú vận hành

- Video và HLS nằm trong volume `video_data`; PostgreSQL ở `postgres_data`, nên vẫn tồn tại sau restart.
- Không đưa video binary vào PostgreSQL. Để dùng ổ ngoài, thay volume `video_data` bằng bind mount tới ổ đó và đặt `STORAGE_LOCAL_PATH=/data`.
- Cloudflare R2 là bước tiếp theo: triển khai adapter S3-compatible và URL ký phía server; không đưa access key ra trình duyệt.
- Chỉ upload/phân phối nội dung bạn có quyền sử dụng. Hệ thống không thể ngăn sao chép tuyệt đối.
