# THƯ MỤC CHỨA MÔ HÌNH 3D HỌC SINH (.GLB / .GLTF)
## Trường học 3D Tiểu học & THCS — Chuẩn Đồ họa Disney/Pixar

Hệ thống đã tích hợp sẵn module `GLTFLoader` tự động nhận diện mô hình 3D thực tế (`.glb`). 
Chỉ cần bạn copy các file `.glb` vào thư mục này, hệ thống sẽ tự động hiển thị mô hình 3D sắc nét 100% trong cả màn hình xem trước và toàn bộ thế giới 3D (sân trường, lớp học)!

---

### 1. Quy ước đặt tên file (10 File tương ứng 5 khối lớp)

| Khối lớp | Học sinh Nữ (Váy xếp ly / Tóc bồng) | Học sinh Nam (Quần soóc / Sơ mi) |
| :--- | :--- | :--- |
| **Lớp 1** | `girl_grade1.glb` | `boy_grade1.glb` |
| **Lớp 2** | `girl_grade2.glb` | `boy_grade2.glb` |
| **Lớp 3** | `girl_grade3.glb` | `boy_grade3.glb` |
| **Lớp 4** | `girl_grade4.glb` | `boy_grade4.glb` |
| **Lớp 5** | `girl_grade5.glb` | `boy_grade5.glb` |

---

### 2. Cách tạo file .GLB miễn phí trong 1-2 phút bằng AI 3D (Không cần biết vẽ 3D)

Bạn có thể dùng chính các bức ảnh mẫu đã cắt trong suốt trong thư mục `public/avatars/` hoặc các ảnh thiết kế Turnaround Sheet bạn đã gửi:

#### Cách 1: Dùng Tripo3D (Rất nhanh, đẹp, miễn phí)
1. Truy cập trang web: [https://www.tripo3d.ai/](https://www.tripo3d.ai/) (hoặc tải app Tripo).
2. Bấm **"Generate 3D"** -> Chọn tính năng **"Image to 3D"**.
3. Tải ảnh nhân vật lên (ví dụ tải `public/avatars/girl_grade1_pose.png` hoặc ảnh chính diện `girl_grade1_front.png`).
4. Bấm **Generate** -> Chờ khoảng 40 giây, AI sẽ sinh ra mô hình 3D xoay 360 độ cực đẹp!
5. Bấm **Export / Download** -> Chọn định dạng **`.glb`**.
6. Đổi tên file tải về thành `girl_grade1.glb` và ném vào thư mục `public/models/avatars/` này.

#### Cách 2: Dùng Meshy AI
1. Truy cập: [https://www.meshy.ai/](https://www.meshy.ai/)
2. Đăng nhập miễn phí -> Chọn **"Image to 3D"**.
3. Tải ảnh nhân vật lên -> Chọn phong cách "Cartoon / Stylized" -> Bấm Generate.
4. Tải file kết quả định dạng **`.glb`** về và lưu vào thư mục này.

---

### 3. Cơ chế hoạt động của mã nguồn
- Nếu có file `.glb`: Hệ thống sẽ tự động tắt mô hình ghép khối cũ và hiển thị mô hình 3D chuẩn Pixar xịn 100%.
- Nếu chưa có file `.glb`: Hệ thống tự động kích hoạt chế độ Fallback, giữ nguyên hoạt động bình thường mà không gây lỗi trang web.

