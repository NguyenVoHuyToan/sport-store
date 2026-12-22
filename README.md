# Sports Shop

Sports Shop là cửa hàng thể thao xây dựng với Next.js App Router, Redux Toolkit, Tailwind CSS và API Express/MongoDB. Ứng dụng hỗ trợ duyệt và lọc sản phẩm, tìm kiếm, tài khoản, giỏ hàng được lưu trên trình duyệt và đặt hàng COD có kiểm tra tồn kho phía máy chủ.

## Chạy local

Yêu cầu Node.js 18+ và MongoDB.

1. Tạo `backend/.env`:

   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/sport-store
   JWT_SECRET=replace-with-a-long-random-secret
   ```

2. Cài và chạy API:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

   To add the sample catalog to an empty database, run `npm run seed` from `backend`. It only inserts products whose slugs are not already present.

3. Tạo `frontend-next/.env.local` nếu API không chạy ở địa chỉ mặc định:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. Cài và chạy giao diện trong một terminal khác:

   ```powershell
   cd frontend-next
   npm install
   npm run dev
   ```

Mở [http://localhost:3000](http://localhost:3000). Nếu bỏ qua `.env.local`, frontend dùng `http://localhost:5000/api`.

## Các luồng chính

- Tìm kiếm theo tên, lọc sản phẩm theo danh mục, thương hiệu và khoảng giá.
- Chọn size/màu, thêm nhiều biến thể vào giỏ; nội dung giỏ được lưu trong local storage.
- Đăng ký/đăng nhập; checkout yêu cầu đăng nhập và chuyển trở lại checkout sau khi đăng nhập.
- Đặt hàng COD qua `POST /api/orders`. Backend lấy giá từ cơ sở dữ liệu, kiểm tra tồn kho, giữ số lượng trước khi lưu đơn và hoàn lại số lượng nếu tạo đơn thất bại.
- Viết đánh giá cho sản phẩm khi đã đăng nhập.

## Cấu trúc

- `frontend-next/src/app`: trang và định tuyến Next.js.
- `frontend-next/src/store`: Redux Toolkit, RTK Query, auth và cart.
- `frontend-next/src/widgets`, `entities`, `shared`: UI theo miền, thành phần dùng chung và cấu hình API.
- `backend/routes`, `controller`, `model`: REST API, nghiệp vụ và Mongoose models.

Để chạy backend trong production, cần đặt `NODE_ENV=production`, `MONGO_URI` và một `JWT_SECRET` riêng đủ mạnh. Đăng ký công khai chỉ tạo tài khoản người dùng; quyền admin phải được cấp bằng quy trình quản trị đáng tin cậy.

## Kiểm tra

```powershell
cd frontend-next
npm run lint
npx tsc --noEmit
npm run build
```
