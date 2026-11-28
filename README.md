# Hollow Lingo

Web học từ vựng phong cách Halloween. Thuần HTML/CSS/JS, không cần build, không cần backend.
Dữ liệu người dùng được lưu trong `localStorage` của trình duyệt.

## Chạy thử trên máy

Mở trực tiếp `index.html`, hoặc chạy server cục bộ:

```bash
python -m http.server 8000
# rồi mở http://localhost:8000
```

## Cấu trúc

```
index.html
assets/images/   # logo, hình ảnh
css/             # giao diện
js/              # logic (nạp theo thứ tự trong index.html)
render.yaml      # cấu hình deploy Render
```

## Deploy lên Render (Static Site)

1. Đẩy repo lên GitHub.
2. Vào https://dashboard.render.com → **New +** → **Static Site**.
3. Chọn repo này. Điền:
   - **Build Command:** để trống (hoặc `echo "no build"`)
   - **Publish Directory:** `.`
4. Bấm **Create Static Site**. Mỗi lần `git push`, Render tự deploy lại.

Hoặc dùng **New + → Blueprint** để Render đọc `render.yaml` tự động.
