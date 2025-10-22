# lq-ndl

Module này cung cấp dữ liệu về tướng và trang phục (skins) của game Liên Quân Mobile, giúp bạn dễ dàng truy cập và sử dụng trong các dự án của mình.

## Cài đặt

Để cài đặt module này, bạn có thể sử dụng npm:

```bash
npm install lq-ndl
```

## Cách sử dụng

Sau khi cài đặt, bạn có thể import module vào dự án Node.js của mình và truy cập dữ liệu:

```javascript
const lqData = require('lq-ndl');

// Lấy danh sách tất cả tướng
console.log('Tất cả tướng:', lqData.champions);

// Lấy danh sách tất cả trang phục
console.log('Tất cả trang phục:', lqData.allSkins);

// Ví dụ: Tìm thông tin về tướng Yorn
const yorn = lqData.champions.find(c => c.id === 'yorn');
if (yorn) {
  console.log('Tên tướng:', yorn.name);
  console.log('Các trang phục của Yorn:', yorn.skins);
}
```

## Cấu trúc dữ liệu

Module này xuất ra hai mảng chính:

*   `champions`: Một mảng các đối tượng tướng. Mỗi đối tượng tướng có cấu trúc:
    ```javascript
    {
      id: 'id_tuong',
      name: 'Tên tướng',
      skins: [
        { id: 'id_trang_phuc', name: 'Tên trang phục' },
        // ... các trang phục khác
      ]
    }
    ```

*   `allSkins`: Một mảng phẳng chứa tất cả các đối tượng trang phục. Mỗi đối tượng trang phục có cấu trúc:
    ```javascript
    {
      championId: 'id_tuong',
      championName: 'Tên tướng',
      skinId: 'id_trang_phuc',
      skinName: 'Tên trang phục'
    }
    ```

## Đóng góp

Bạn có thể đóng góp thêm dữ liệu tướng và trang phục bằng cách chỉnh sửa file `index.js`.

1.  **Thêm tướng mới:** Thêm một đối tượng tướng vào mảng `champions` theo cấu trúc đã định.
2.  **Thêm trang phục mới:** Thêm đối tượng trang phục vào mảng `skins` của tướng tương ứng.

Sau khi thêm dữ liệu, hãy đảm bảo rằng cấu trúc JSON vẫn hợp lệ.
