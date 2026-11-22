# Hướng dẫn tự động tạo & đăng Facebook Reels cho class.id.vn (Cách 1: Meta Graph API chính thức)

Hệ thống gồm 2 phần chạy ngay trong repo này, **không bao giờ dùng mật khẩu Facebook cá nhân**:

1. **Xưởng quay & dựng Reels 9:16 tự động (`scripts/produce-reels.mjs`)**: tự quay sân trường 3D thật trên Chrome ở độ phân giải `1080×1920`, gắn phụ đề đúng vùng an toàn Reels, lồng tiếng Việt (giọng `Linh`) + nhạc nền nhẹ tự tổng hợp (không lo bản quyền) và xuất ra `marketing/output/*.mp4`.
2. **Trình đăng Reels chính thức qua Meta Graph API (`scripts/publish-facebook-reel.mjs`)**: chỉ dùng `FB_PAGE_ID` và `FB_PAGE_ACCESS_TOKEN` lưu trong `.env` (đã có trong `.gitignore`).

---

## Bước 1: Tạo Fanpage & Lấy `FB_PAGE_ID` + `FB_PAGE_ACCESS_TOKEN` (5 phút)

1. Tạo Fanpage mới trên Facebook của bạn (gợi ý tên: **Trường Học 3D - Tiểu học & THCS Lớp 1–9**).
2. Vào [Meta for Developers](https://developers.facebook.com/) → **My Apps** → **Create App** → chọn loại **Business / Manage everything on your Page**.
3. Mở **Tools → Graph API Explorer**:
   - Chọn App bạn vừa tạo.
   - Ở mục **User or Page**, chọn **Get Page Access Token** → chọn đúng Fanpage mới tạo.
   - Cấp các quyền sau:
     - `pages_show_list`
     - `pages_read_engagement`
     - `pages_manage_posts`
   - Bấm **Generate Access Token**.
4. *(Khuyên dùng)* Đổi sang **Long-lived Page Access Token** (không hết hạn sau 1 giờ) tại **Tools → Access Token Debugger → Extend Access Token**.
5. Lấy **Page ID** bằng cách gọi `me?fields=id,name` trong Graph API Explorer (hoặc xem trong phần *Giới thiệu → Tính minh bạch của Trang*).

---

## Bước 2: Điền vào file `.env` ở thư mục gốc dự án

```env
FB_PAGE_ID=123456789012345
FB_PAGE_ACCESS_TOKEN=EAAxxxxxxxx...
FB_GRAPH_VERSION=v21.0
```

> File `.env` đã nằm trong `.gitignore`, tuyệt đối không commit lên GitHub.

---

## Bước 3: Kiểm tra kết nối, dựng video & đăng Reels

```bash
# 1. Kiểm tra kết nối tới Fanpage (chưa đăng gì)
npm run reels:verify

# 2. Quay & dựng toàn bộ 3 video Reels 9:16 (1080x1920 MP4)
npm run reels:build
# Hoặc dựng riêng 1 video:
npm run reels:build -- --only=01-truong-hoc-3d-tren-web

# 3. Chạy thử dry-run kiểm tra caption & comment trước khi đăng
npm run reels:publish -- --reel=01-truong-hoc-3d-tren-web --dry-run

# 4. Đăng thật lên Fanpage + tự thả bình luận đầu tiên chứa link class.id.vn
npm run reels:publish -- --reel=01-truong-hoc-3d-tren-web

# 5. Hoặc lên lịch đăng tự động vào khung giờ vàng (ví dụ 20h00 tối mai):
npm run reels:publish -- --reel=02-tu-tieu-hoc-sang-thcs --schedule=2026-11-23T20:00:00+07:00
```

## Mẹo mở rộng hàng tuần
- Mở [marketing/reels-catalog.mjs](../marketing/reels-catalog.mjs) để thêm kịch bản mới (ví dụ: đố vui Toán lớp 1–5, KHTN lớp 7, góc sân trường hoàng hôn).
- Luôn để link `https://www.class.id.vn` ở trường `firstComment` thay vì `description` để thuật toán Facebook Reels phân phối tự nhiên tốt nhất.
