// /**
//  * 
//  * // src/data/AllProduct.js
// import img1 from "../image/image1.jpg";
// import img12 from "../image/image12.jpg";
// import img21 from "../image/image21.jpg";
// import img27 from "../image/image27.jpg";
// import img32 from "../image/image32.jpg";
// import img37 from "../image/image37.jpg";
// // Hình phụ cho từng phòng
// import img2 from "../image/image2.jpg";
// import img3 from "../image/image3.jpg";
// import img4 from "../image/image4.jpg";
// import img5 from "../image/image5.jpg";

// import img13 from "../image/image13.jpg";
// import img14 from "../image/image14.jpg";
// import img15 from "../image/image15.jpg";
// import img16 from "../image/image16.jpg";

// import img22 from "../image/image22.jpg";
// import img23 from "../image/image23.jpg";
// import img24 from "../image/image24.jpg";
// import img25 from "../image/image25.jpg";

// import img28 from "../image/image28.jpg";
// import img29 from "../image/image29.jpg";
// import img30 from "../image/image30.jpg";
// import img31 from "../image/image31.jpg";

// import img36 from "../image/image36.jpg";
// import img33 from "../image/image33.jpg";
// import img34 from "../image/image34.jpg";
// import img35 from "../image/image35.jpg";

// import img38 from "../image/image38.jpg";
// import img39 from "../image/image39.jpg";
// import img40 from "../image/image40.jpg";
// import img41 from "../image/image41.jpg";
// const AllProduct = [
//   {
//     id: "room-1",
//     title: "Phòng trọ Gò Vấp - Gần Đại học IUH",
//     price: "2.5tr/tháng",
//     area: "25m²",
//     location: "237/33 Phạm Văn Chiêu, phường 14, quận Gò Vấp",
//     rating: 4.6,
//     thumbnail: img1,
//     images: [img1, img2, img3, img4, img5],
//     description: "Phòng rộng rãi, sạch sẽ, có ban công và khu vực nấu ăn riêng.",
//     // Thông tin liên hệ riêng cho phòng này
//     contact: {
//       owner: "Chị Hoa",
//       phone: "0901 234 567",
//       email: "chihoa@gmail.com",
//       zalo: "0901 234 567",
//       facebook: "facebook.com/chihoa",
//       createdAt: "15/12/2024"
//     },
//     // Tiện ích riêng cho phòng này
//     amenities: [
//       { name: "Wifi miễn phí", icon: "wifi" },
//       { name: "Chỗ đậu xe", icon: "car" },
//       { name: "Điều hòa", icon: "snowflake" },
//       { name: "TV", icon: "tv" },
//       { name: "Bếp riêng", icon: "utensils" },
//       { name: "Máy giặt chung", icon: "washing-machine" }
//     ],
//     // Thông tin bổ sung
//     additional: {
//       deposit: "1 tháng tiền phòng",
//       electricCost: "4,000đ/số",
//       waterCost: "25,000đ/người/tháng",
//       internetCost: "Miễn phí",
//       rules: [
//         "Không hút thuốc trong phòng",
//         "Không nuôi thú cưng",
//         "Giờ giấc tự do",
//         "Có thể nấu ăn"
//       ]
//     }
//   },
//   {
//     id: "room-2",
//     title: "Phòng trọ Gò Vấp - Lê Đức Thọ",
//     price: "3.5tr/tháng",
//     area: "22m²",
//     location: "736/192 Lê Đức Thọ, phường 15, quận Gò Vấp",
//     rating: 4.7,
//     thumbnail: img12,
//     images: [img12, img13, img14, img15, img16],
//     description: "Phòng khép kín, yên tĩnh, phù hợp với sinh viên hoặc nhân viên văn phòng.",
//     // Thông tin liên hệ khác
//     contact: {
//       owner: "Anh Minh",
//       phone: "0912 345 678",
//       email: "anhminh@gmail.com",
//       zalo: "0912 345 678",
//       facebook: "facebook.com/anhminh",
//       createdAt: "10/12/2024"
//     },
//     amenities: [
//       { name: "Wifi miễn phí", icon: "wifi" },
//       { name: "Điều hòa", icon: "snowflake" },
//       { name: "TV", icon: "tv" },
//       { name: "Tủ lạnh", icon: "refrigerator" },
//       { name: "Bàn học", icon: "desk" }
//     ],
//     additional: {
//       deposit: "2 tháng tiền phòng",
//       electricCost: "3,500đ/số",
//       waterCost: "30,000đ/người/tháng",
//       internetCost: "Miễn phí",
//       rules: [
//         "Không hút thuốc",
//         "Không tiếp khách sau 22h",
//         "Giữ vệ sinh chung",
//         "Không nấu ăn trong phòng"
//       ]
//     }
//   },
//   {
//     id: "room-3",
//     title: "Phòng trọ Quận 3 - Gần trung tâm",
//     price: "4.5tr/tháng",
//     area: "35m²",
//     location: "12 Võ Văn Tần, Quận 3",
//     rating: 4.8,
//     thumbnail: img21,
//     images: [img21, img22, img23, img24, img25],
//     description: "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
//     // Thông tin liên hệ khác nữa
//     contact: {
//       owner: "Cô Lan",
//       phone: "0923 456 789",
//       email: "colan@gmail.com",
//       zalo: "0923 456 789",
//       facebook: "facebook.com/colan",
//       createdAt: "08/12/2024"
//     },
//     amenities: [
//       { name: "Wifi miễn phí", icon: "wifi" },
//       { name: "Chỗ đậu xe", icon: "car" },
//       { name: "Điều hòa", icon: "snowflake" },
//       { name: "TV", icon: "tv" },
//       { name: "Tủ lạnh", icon: "refrigerator" },
//       { name: "Máy giặt riêng", icon: "washing-machine" },
//       { name: "Ban công", icon: "balcony" },
//       { name: "Bếp riêng", icon: "utensils" }
//     ],
//     additional: {
//       deposit: "1 tháng tiền phòng",
//       electricCost: "3,800đ/số",
//       waterCost: "20,000đ/người/tháng",
//       internetCost: "Miễn phí",
//       rules: [
//         "Tự do về giờ giấc",
//         "Có thể nuôi thú cưng nhỏ",
//         "Có thể nấu ăn",
//         "Không hút thuốc trong nhà"
//       ]
//     }
//   },
//   {
//     id: "room-4",
//     title: "Phòng trọ Quận 12 - Gần trung tâm",
//     price: "4.5tr/tháng",
//     area: "40m²",
//     location: "12 Vườn Lài, Quận 12",
//     rating: 4.8,
//     thumbnail: img27,
//     images: [img27, img28, img29, img30, img31],
//     description: "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
//     // Thông tin liên hệ khác nữa
//     contact: {
//       owner: "Anh Tú",
//       phone: "0923 456 789",
//       email: "tudu@gmail.com",
//       zalo: "0923 456 789",
//       facebook: "facebook.com/tudu",
//       createdAt: "08/12/2025"
//     },
//     amenities: [
//       { name: "Wifi miễn phí", icon: "wifi" },
//       { name: "Chỗ đậu xe", icon: "car" },
//       { name: "Điều hòa", icon: "snowflake" },
//       { name: "Máy giặt chung", icon: "washing-machine" },
//       { name: "Ban công", icon: "balcony" },
//       { name: "Bếp riêng", icon: "utensils" }
//     ],
//     additional: {
//       deposit: "1 tháng tiền phòng",
//       electricCost: "3,800đ/số",
//       waterCost: "20,000đ/người/tháng",
//       internetCost: "Miễn phí",
//       rules: [
//         "Tự do về giờ giấc",
//         "Có thể nuôi thú cưng nhỏ",
//         "Có thể nấu ăn",
//         "Không hút thuốc trong nhà"
//       ]
//     }
//   },
//   {
//     id: "room-5",
//     title: "Phòng trọ Gò Vấp",
//     price: "6tr/tháng",
//     area: "40m²",
//     location: "13 Quang Trung, Gò Vấp",
//     rating: 4.8,
//     thumbnail: img32,
//     images: [img32,img33, img34, img35, img36],
//     description: "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
//     // Thông tin liên hệ khác nữa
//     contact: {
//       owner: "Anh Bảo",
//       phone: "0923 456 789",
//       email: "baongu@gmail.com",
//       zalo: "0923 456 789",
//       facebook: "facebook.com/baongu",
//       createdAt: "08/12/2025"
//     },
//     amenities: [
//       { name: "Wifi miễn phí", icon: "wifi" },
//       { name: "Chỗ đậu xe", icon: "car" },
//       { name: "Điều hòa", icon: "snowflake" },
//       { name: "Máy giặt riêng", icon: "washing-machine" },
//       { name: "Ban công", icon: "balcony" },
//       { name: "Bếp riêng", icon: "utensils" }
//     ],
//     additional: {
//       deposit: "1 tháng tiền phòng",
//       electricCost: "3,800đ/số",
//       waterCost: "20,000đ/người/tháng",
//       internetCost: "Miễn phí",
//       rules: [
//         "Tự do về giờ giấc",
//         "Có thể nuôi thú cưng nhỏ",
//         "Có thể nấu ăn",
//         "Không hút thuốc trong nhà"
//       ]
//     }
//   },
//   {
//     id: "room-6",
//     title: "Phòng trọ Gò Vấp",
//     price: "4tr/tháng",
//     area: "35m²",
//     location: "34 Quang Trung, Gò Vấp",
//     rating: 4.8,
//     thumbnail: img37,
//     images: [img37,img38, img39, img40, img41],
//     description: "Phòng lớn thoáng mát yên tĩnh.",
//     // Thông tin liên hệ khác nữa
//     contact: {
//       owner: "Chị Nhi",
//       phone: "0923 456 789",
//       email: "nhi@gmail.com",
//       zalo: "0923 456 789",
//       facebook: "facebook.com/nhi",
//       createdAt: "08/9/2025"
//     },
//     amenities: [
//       { name: "Wifi miễn phí", icon: "wifi" },
//       { name: "Chỗ đậu xe", icon: "car" },
//       { name: "Điều hòa", icon: "snowflake" },
//       { name: "Ban công", icon: "balcony" },
//       { name: "Bếp riêng", icon: "utensils" }
//     ],
//     additional: {
//       deposit: "1 tháng tiền phòng",
//       electricCost: "3,800đ/số",
//       waterCost: "20,000đ/người/tháng",
//       internetCost: "Miễn phí",
//       rules: [
//         "Tự do về giờ giấc",
//         "Có thể nuôi thú cưng nhỏ",
//         "Có thể nấu ăn",
//         "Không hút thuốc trong nhà"
//       ]
//     }
//   },
// ];

// export default AllProduct;
//  */

// import axios from "axios";
// import BASE_URL from "../config";
// let AllProduct = [];

// try {
//   const response = await axios.get(`${BASE_URL}/api/bai-dang/all-product`, {
//     headers: { "ngrok-skip-browser-warning": "true" } // tránh warning ngrok
//   });
//   console.log("Dữ liệu backend trả về:", response.data);

//   // Nếu response.data là array => dùng trực tiếp
//   if (Array.isArray(response.data)) {
//     AllProduct = response.data.map(item => ({
//       ...item,
//       images: item.imageUrls || [`${BASE_URL}/uploads/${item.tenFileAnh}`],
//       thumbnail: item.imageUrls?.[0] || `${BASE_URL}/uploads/${item.tenFileAnh}`,
//       amenities: item.amenities || [],
//       contact: {
//         owner: item.owner || "Chủ trọ",
//         phone: item.phone || "0123 456 789",
//         email: item.email || "contact@example.com",
//         createdAt: item.ngayDang || "15/12/2024"
//       }
//     }));
//   } else if (response.data.content) {
//     // Trường hợp backend trả về { content: [...] }
//     AllProduct = response.data.content.map(item => ({
//       ...item,
//       images: item.imageUrls || [`${BASE_URL}/uploads/${item.tenFileAnh}`],
//       thumbnail: item.imageUrls?.[0] || `${BASE_URL}/uploads/${item.tenFileAnh}`,
//       amenities: item.amenities || [],
//       contact: {
//         owner: item.owner || "Chủ trọ",
//         phone: item.phone || "0123 456 789",
//         email: item.email || "contact@example.com",
//         createdAt: item.ngayDang || "15/12/2024"
//       }
//     }));
//   } else {
//     console.error("Dữ liệu API không đúng định dạng mong đợi:", response.data);
//   }
// } catch (error) {
//   console.error("Lỗi tải dữ liệu AllProduct:", error);
//   AllProduct = []; // fallback rỗng
// }

// export default Array.isArray(AllProduct) ? AllProduct : [];
// src/data/AllProduct.js
import axios from "axios";
import BASE_URL from "../config";

// ======= Ảnh local (cứng) =======
import img1 from "../image/image1.jpg";
import img12 from "../image/image12.jpg";
import img21 from "../image/image21.jpg";
import img27 from "../image/image27.jpg";
import img32 from "../image/image32.jpg";
import img37 from "../image/image37.jpg";

import img2 from "../image/image2.jpg";
import img3 from "../image/image3.jpg";
import img4 from "../image/image4.jpg";
import img5 from "../image/image5.jpg";

import img13 from "../image/image13.jpg";
import img14 from "../image/image14.jpg";
import img15 from "../image/image15.jpg";
import img16 from "../image/image16.jpg";

import img22 from "../image/image22.jpg";
import img23 from "../image/image23.jpg";
import img24 from "../image/image24.jpg";
import img25 from "../image/image25.jpg";

import img28 from "../image/image28.jpg";
import img29 from "../image/image29.jpg";
import img30 from "../image/image30.jpg";
import img31 from "../image/image31.jpg";

import img33 from "../image/image33.jpg";
import img34 from "../image/image34.jpg";
import img35 from "../image/image35.jpg";
import img36 from "../image/image36.jpg";

import img38 from "../image/image38.jpg";
import img39 from "../image/image39.jpg";
import img40 from "../image/image40.jpg";
import img41 from "../image/image41.jpg";

// ======= DỮ LIỆU CỨNG MẶC ĐỊNH =======
const defaultProducts = [
  {
    id: "room-1",
    title: "Phòng trọ Gò Vấp - Gần Đại học IUH",
    price: "2.5tr/tháng",
    area: "25m²",
    location: "237/33 Phạm Văn Chiêu, phường 14, quận Gò Vấp",
    rating: 4.6,
    thumbnail: img1,
    images: [img1, img2, img3, img4, img5],
    description: "Phòng rộng rãi, sạch sẽ, có ban công và khu vực nấu ăn riêng.",
    contact: {
      owner: "Chị Hoa",
      phone: "0901 234 567",
      email: "chihoa@gmail.com",
      createdAt: "15/12/2024"
    },
    amenities: [
      { name: "Wifi miễn phí", icon: "wifi" },
      { name: "Chỗ đậu xe", icon: "car" },
      { name: "Điều hòa", icon: "snowflake" },
      { name: "TV", icon: "tv" },
      { name: "Bếp riêng", icon: "utensils" },
      { name: "Máy giặt chung", icon: "washing-machine" }
    ],
    additional: {
      deposit: "1 tháng tiền phòng",
      electricCost: "4,000đ/số",
      waterCost: "25,000đ/người/tháng",
      internetCost: "Miễn phí"
    }
  },
  {
    id: "room-2",
    title: "Phòng trọ Gò Vấp - Lê Đức Thọ",
    price: "3.5tr/tháng",
    area: "22m²",
    location: "736/192 Lê Đức Thọ, phường 15, quận Gò Vấp",
    rating: 4.7,
    thumbnail: img12,
    images: [img12, img13, img14, img15, img16],
    description: "Phòng khép kín, yên tĩnh, phù hợp với sinh viên hoặc nhân viên văn phòng.",
    contact: {
      owner: "Anh Minh",
      phone: "0912 345 678",
      email: "anhminh@gmail.com",
      createdAt: "10/12/2024"
    },
    amenities: [
      { name: "Wifi miễn phí", icon: "wifi" },
      { name: "Điều hòa", icon: "snowflake" },
      { name: "TV", icon: "tv" },
      { name: "Tủ lạnh", icon: "refrigerator" }
    ]
  },
  {
    id: "room-3",
    title: "Phòng trọ Quận 3 - Gần trung tâm",
    price: "4.5tr/tháng",
    area: "35m²",
    location: "12 Võ Văn Tần, Quận 3",
    rating: 4.8,
    thumbnail: img21,
    images: [img21, img22, img23, img24, img25],
    description: "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
    contact: {
      owner: "Cô Lan",
      phone: "0923 456 789",
      email: "colan@gmail.com",
      createdAt: "08/12/2024"
    },
    amenities: [
      { name: "Wifi miễn phí", icon: "wifi" },
      { name: "Ban công", icon: "balcony" }
    ]
  },
  {
    id: "room-4",
    title: "Phòng trọ Quận 12 - Gần trung tâm",
    price: "4.5tr/tháng",
    area: "40m²",
    location: "12 Vườn Lài, Quận 12",
    rating: 4.8,
    thumbnail: img27,
    images: [img27, img28, img29, img30, img31],
    description: "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
    contact: {
      owner: "Anh Tú",
      phone: "0923 456 789",
      email: "tudu@gmail.com",
      createdAt: "08/12/2025"
    },
    amenities: [
      { name: "Wifi miễn phí", icon: "wifi" },
      { name: "Bếp riêng", icon: "utensils" }
    ]
  },
  {
    id: "room-5",
    title: "Phòng trọ Gò Vấp",
    price: "6tr/tháng",
    area: "40m²",
    location: "13 Quang Trung, Gò Vấp",
    rating: 4.8,
    thumbnail: img32,
    images: [img32, img33, img34, img35, img36],
    description: "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
    contact: {
      owner: "Anh Bảo",
      phone: "0923 456 789",
      email: "baongu@gmail.com",
      createdAt: "08/12/2025"
    },
    amenities: [
      { name: "Wifi miễn phí", icon: "wifi" },
      { name: "Máy giặt riêng", icon: "washing-machine" }
    ]
  },
  {
    id: "room-6",
    title: "Phòng trọ Gò Vấp",
    price: "4tr/tháng",
    area: "35m²",
    location: "34 Quang Trung, Gò Vấp",
    rating: 4.8,
    thumbnail: img37,
    images: [img37, img38, img39, img40, img41],
    description: "Phòng lớn thoáng mát yên tĩnh.",
    contact: {
      owner: "Chị Nhi",
      phone: "0923 456 789",
      email: "nhi@gmail.com",
      createdAt: "08/9/2025"
    },
    amenities: [
      { name: "Wifi miễn phí", icon: "wifi" },
      { name: "Ban công", icon: "balcony" }
    ]
  }
];

// ======= HÀM LẤY ALL PRODUCT =======
let AllProduct = [...defaultProducts];

try {
  const response = await axios.get(`${BASE_URL}/api/bai-dang/all-product`, {
    headers: { "ngrok-skip-browser-warning": "true" }
  });

  let backendData = [];

  if (Array.isArray(response.data)) {
    backendData = response.data.map(item => ({
      ...item,
      images: item.imageUrls || [`${BASE_URL}/uploads/${item.tenFileAnh}`],
      thumbnail: item.imageUrls?.[0] || `${BASE_URL}/uploads/${item.tenFileAnh}`,
      amenities: item.amenities || [],
      contact: {
        owner: item.owner || "Chủ trọ",
        phone: item.phone || "0123 456 789",
        email: item.email || "contact@example.com",
        createdAt: item.ngayDang || "15/12/2024"
      }
    }));
  } else if (response.data.content) {
    backendData = response.data.content.map(item => ({
      ...item,
      images: item.imageUrls || [`${BASE_URL}/uploads/${item.tenFileAnh}`],
      thumbnail: item.imageUrls?.[0] || `${BASE_URL}/uploads/${item.tenFileAnh}`,
      amenities: item.amenities || [],
      contact: {
        owner: item.owner || "Chủ trọ",
        phone: item.phone || "0123 456 789",
        email: item.email || "contact@example.com",
        createdAt: item.ngayDang || "15/12/2024"
      }
    }));
  }

  // ✅ Merge dữ liệu cứng + dữ liệu từ backend
  AllProduct = [...defaultProducts, ...backendData];
} catch (error) {
  console.error("Lỗi tải dữ liệu AllProduct:", error);
  AllProduct = defaultProducts; // fallback: chỉ có dữ liệu cứng
}

export default AllProduct;
