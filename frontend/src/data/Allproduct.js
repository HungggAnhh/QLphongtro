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
      createdAt: "15/12/2024",
    },
    amenities: [
      "Wifi miễn phí",
      "Chỗ đậu xe",
      "Điều hòa",
      "TV",
      "Bếp riêng",
      "Máy giặt chung",
    ],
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
    description:
      "Phòng khép kín, yên tĩnh, phù hợp với sinh viên hoặc nhân viên văn phòng.",
    contact: {
      owner: "Anh Minh",
      phone: "0912 345 678",
      email: "anhminh@gmail.com",
      createdAt: "10/12/2024",
    },
    amenities: ["Wifi miễn phí", "Điều hòa", "TV", "Tủ lạnh"],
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
    description:
      "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
    contact: {
      owner: "Cô Lan",
      phone: "0923 456 789",
      email: "colan@gmail.com",
      createdAt: "08/12/2024",
    },
    amenities: ["Wifi miễn phí", "Ban công"],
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
    description:
      "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
    contact: {
      owner: "Anh Tú",
      phone: "0923 456 789",
      email: "tudu@gmail.com",
      createdAt: "08/12/2025",
    },
    amenities: ["Wifi miễn phí", "Bếp riêng"],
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
    description:
      "Phòng lớn có đầy đủ tiện nghi, gần các tuyến xe bus và trung tâm mua sắm.",
    contact: {
      owner: "Anh Bảo",
      phone: "0923 456 789",
      email: "baongu@gmail.com",
      createdAt: "08/12/2025",
    },
    amenities: ["Wifi miễn phí", "Máy giặt riêng"],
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
      createdAt: "08/09/2025",
    },
    amenities: ["Wifi miễn phí", "Ban công"],
  },
];

// ======= HÀM LẤY ALL PRODUCT =======
let AllProduct = [...defaultProducts];

try {
  const res = await axios.get(`${BASE_URL}/api/bai-dang/all-product`, {
    headers: { "ngrok-skip-browser-warning": "true", Accept: "application/json" },
  });

  const raw = Array.isArray(res.data) ? res.data : res.data?.content ?? [];

  const backendData = raw.map((item) => {
    const images = Array.isArray(item.images) ? item.images : [];
    const thumbnail =
      item.thumbnail ||
      images[0] ||
      (item.tenFileAnh ? `${BASE_URL}/uploads/${item.tenFileAnh}` : null);

    const amenities = Array.isArray(item.amenities) ? item.amenities : [];
    const contact = {
      owner: item.contact?.owner ?? "Chủ trọ",
      phone: item.contact?.phone ?? "0123 456 789",
      email: item.contact?.email ?? "contact@example.com",
      createdAt: item.contact?.createdAt ?? item.ngayDang ?? "",
    };

    return {
      ...item,
      thumbnail,
      images: images.length ? images : (thumbnail ? [thumbnail] : []),
      amenities,
      contact,
    };
  });

  AllProduct = [...defaultProducts, ...backendData];
} catch (err) {
  console.error("Lỗi tải dữ liệu AllProduct:", err);
  AllProduct = defaultProducts;
}

export default AllProduct;
