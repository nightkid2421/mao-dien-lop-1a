# THƯ MỤC MÔ HÌNH 3D NGƯỜI THẬT (.GLB / .GLTF)
## Trường học 3D Tiểu học & THCS — `class.id.vn`

Hệ thống (`src/avatar-model-loader.js`) đã tích hợp sẵn **GLTFLoader + DRACOLoader + SkeletonUtils + Animation State Machine** (tự động chuyển mượt giữa `idle` / `walk` / `wave` / `sit`).

Đặt file `.glb` vào thư mục `public/models/avatars/` để dùng thay cho nhân vật dựng bằng code. Khi chưa có mô hình giáo viên, ứng dụng giữ nguyên cô giáo và Thầy Thái dựng sẵn, không gửi yêu cầu tới tệp bị thiếu.

Vite xác định danh sách GLB giáo viên có trên đĩa khi khởi động hoặc dựng bản phát hành. Sau khi thêm `teacher_female.glb` hoặc `teacher_male.glb`, khởi động lại dev server hoặc chạy `npm run build` và triển khai lại. Nếu một GLB đã được phát hành nhưng tải thất bại, ứng dụng vẫn dùng nhân vật dựng sẵn.

---

### 1. Bộ 4 ảnh mẫu A-Pose sẵn sàng tạo 3D (trong `references/`)

| Nhân vật | Ảnh mẫu A-Pose đã tạo sẵn | Tên file `.glb` cần lưu vào `public/models/avatars/` |
| :--- | :--- | :--- |
| **Học sinh Nam (Lớp 1–5)** | `references/boy_primary_apose.jpg` | `boy_primary.glb` *(hoặc `boy_grade1.glb`..`boy_grade5.glb`)* |
| **Học sinh Nữ (Lớp 1–5)** | `references/girl_primary_apose.jpg` | `girl_primary.glb` *(hoặc `girl_grade1.glb`..`girl_grade5.glb`)* |
| **Cô giáo Tiểu học (Áo dài)** | `references/teacher_female_apose.jpg` | `teacher_female.glb` |
| **Thầy Thái (THCS)** | `references/teacher_male_apose.jpg` | `teacher_male.glb` |

> Với học sinh THCS (Lớp 6–9), bạn có thể thêm `boy_secondary.glb` / `girl_secondary.glb` (hoặc `boy_grade6.glb`..`girl_grade9.glb`) nếu muốn đồng phục riêng cấp THCS.

---

### 2. Quy trình tạo file `.glb` người thật trong 3 phút (Tripo3D / Meshy AI)

1. Mở **Tripo3D** (`https://www.tripo3d.ai`) hoặc **Meshy AI** (`https://www.meshy.ai`) → chọn **Image to 3D**.
2. Tải ảnh mẫu trong thư mục `references/` lên (ví dụ `teacher_female_apose.jpg`).
3. Bật chế độ **Realistic PBR** + **Auto-Rigging** (nếu muốn nhân vật cử động xương tay chân).
4. Xuất file định dạng **`.glb`** (nên chọn texture **1024×1024** và nén **Draco** để dung lượng ~2–4 MB, tải nhanh trên điện thoại).
5. *(Tùy chọn để có hoạt ảnh đi bộ / vẫy tay / ngồi)*: Tải `.glb` lên **Adobe Mixamo** (`https://www.mixamo.com`), gán các clip đặt tên chứa `idle`, `walk`, `wave`, `sit` rồi xuất `.glb`.
6. Đổi tên đúng bảng ở mục 1 và copy vào `public/models/avatars/`.
