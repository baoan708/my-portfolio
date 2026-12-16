# Portfolio của bạn — project VS Code thông thường

Website chỉ dùng **HTML, CSS và JavaScript**. Tác phẩm nằm trong thư mục `assets/`. Không cần tài khoản, database hay trang Studio.

## Mở website

Mở `portfolio.code-workspace` trong VS Code. Có ba cách xem:

- Dùng **Live Server** với `index.html`, giống các project HTML khác.
- Hoặc nhấn **F5 → Open my portfolio** (cần Node.js 22 trở lên).
- Hoặc Terminal: `node server.mjs`, rồi mở http://127.0.0.1:4180.

Bạn cũng có thể mở `index.html` trực tiếp để xem ảnh/video cơ bản. Dùng Live Server hoặc máy chủ đi kèm để các tính năng video nhúng, phụ đề và PDF hoạt động ổn định hơn. Sau khi lưu code hoặc thay file, refresh trình duyệt.

## Thêm tác phẩm — chỉ cần hai bước

**Bước 1:** Bỏ file vào thư mục tương ứng:

```text
assets/
  videos/          video MP4, WebM, showreel...
  photography/     ảnh hoặc thư mục riêng cho từng bộ ảnh
  design/          PDF, PNG/JPG, AI, PSD, ZIP và các file sản phẩm
  covers/          ảnh bìa dự án, ảnh bìa trang chủ
  demo/            hình minh họa của bản mẫu
```

**Bước 2:** Mở **`projects.js`**, thêm một mục trong `projects: [ ... ]`. Ví dụ:

```js
{
  id: "my-first-film",
  title: "Tên video của tôi",
  category: "Video",
  year: "2026",
  role: "Director / Editor",
  cover: "assets/covers/my-film.jpg",
  description: "Mô tả ngắn về dự án.",
  story: "Ý tưởng và điều tôi muốn thể hiện.",
  process: "Quá trình thực hiện.",
  preview: false,
  files: [
    { type: "video", src: "assets/videos/my-film.mp4", name: "Final film" },
    { type: "image", src: "assets/photography/behind-the-scenes.jpg", alt: "Hậu trường" }
  ]
}
```

File trong ví dụ phải thực sự tồn tại ở đường dẫn đó. Nhớ dấu phẩy giữa các project và các file. Đường dẫn dùng dấu `/`, tính từ `index.html`; không dán đường dẫn ổ đĩa C:. Nên đặt tên file không dấu, không khoảng trắng và đúng chữ hoa/thường để hoạt động trên hosting.

Thứ tự các mục trong `projects.js` chính là thứ tự trưng bày mặc định. `id` phải khác nhau. `category` dùng một trong **Video, Photography, Design, Other**. Có thể đặt `visible: false` để ẩn một dự án mà vẫn giữ file. Chạy `node tools/check-projects.mjs` để kiểm tra tên file, đường dẫn và danh mục.

Ba dự án đang có là **layout preview**, không phải tác phẩm của bạn. Thay hoặc xóa chúng khi thêm sản phẩm thật. Với tác phẩm thật, đặt `preview: false`.

## Loại file trong `files`

| type | Dùng cho |
| --- | --- |
| `video` | MP4/WebM; MP4 H.264/AAC dễ phát trên nhiều máy nhất |
| `image` | JPG, PNG, WebP, AVIF, GIF, SVG |
| `pdf` | PDF xem trong trang, tùy hỗ trợ của trình duyệt |
| `audio` | MP3, WAV... |
| `file` | AI, PSD, AEP, PRPROJ, BLEND, ZIP và các file gốc để tải xuống |
| `embed` | Link video YouTube hoặc Vimeo |

**Illustrator:** thêm PNG/JPG hoặc PDF xuất từ tác phẩm để khách xem trực tiếp; thêm file `.ai` với `type: "file"` nếu muốn cho tải bản gốc. Trình duyệt không tự render file AI/PSD/AEP/BLEND. Với file HEIC/TIFF hoặc codec video lạ, xuất JPG/MP4 trước để khách xem dễ hơn.

Một bộ ảnh có thể có nhiều dòng `type: "image"`. Viewer có thumbnail, phóng to ảnh, trình chiếu, phím mũi tên và fullscreen. Video dùng điều khiển gốc của trình duyệt và hỗ trợ tua. Escape đóng viewer. Có thể thêm `captions: "assets/videos/subtitles.vtt"` vào một mục video.

## Sửa thông tin của bạn

Phần `profile` đầu `projects.js` chứa tên, giới thiệu, email, artistic statement, mạng xã hội, ảnh bìa, chân dung và showreel. Để `hero` trống thì trang chủ dùng ảnh bìa dự án đầu tiên. Để `statement` trống thì phần artistic statement được ẩn; hãy viết nội dung của chính bạn nếu cần nộp bài.

## Chỉnh code

- **`index.html`**: bố cục trang.
- **`styles.css`**: font, màu, bố cục điện thoại và hiệu ứng.
- **`app.js`**: lọc, tìm kiếm, viewer và điều hướng.
- **`projects.js`**: thông tin cá nhân và toàn bộ danh sách tác phẩm.

## Đưa lên web

“Upload” trong cách làm này nghĩa là bạn thêm file vào project rồi đưa **cả project đã cập nhật** lên hosting. Thêm file trên máy chưa tự đổi website online.

Website chạy trên hosting tĩnh thông thường, ví dụ GitHub Pages, Netlify hoặc Cloudflare Pages. Giữ cấu trúc file và thư mục như trên. Nếu host cần thư mục build, chạy `node build.mjs` và dùng thư mục `dist/` làm đầu ra. Video lớn nên được nén phù hợp hoặc dùng link YouTube/Vimeo nhúng, tùy giới hạn file/dung lượng của nơi bạn host.

Không cần `npm install`; project không dùng thư viện ngoài. Font và hai ảnh preview lấy từ Internet, có ghi nguồn. Bạn thay chúng bằng ảnh của mình; khi mất mạng, ảnh lỗi sẽ chuyển sang hình dự phòng trong `assets/demo/`.

Trước khi nộp: thêm tác phẩm thật, sửa tên/giới thiệu, kiểm tra trên điện thoại, tạo GitHub repository, xác nhận URL công khai hoạt động và chuẩn bị slides theo yêu cầu lớp.
