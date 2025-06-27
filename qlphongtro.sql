USE qlphongtro;


-- bảng người dùng
CREATE TABLE NguoiDung (
	id INT AUTO_INCREMENT PRIMARY KEY,
    TenDangNhap NVARCHAR(50) UNIQUE NOT NULL,
    MatKhau VARCHAR(15) NOT NULL
);

CREATE TABLE XacThuc (
	id INT AUTO_INCREMENT PRIMARY KEY,
    IdNguoiDung INT UNIQUE,
    MaXacThuc VARCHAR(6),
    FOREIGN KEY (IdNguoiDung) REFERENCES NguoiDung(id)
    
);


-- bảng khu
CREATE TABLE Khu (
    MaKhu VARCHAR(10) PRIMARY KEY,
    TenKhu NVARCHAR(20),
    GiaTien INT
);

--  bảng phòng trọ
CREATE TABLE PhongTro (
    MaPT VARCHAR(10) PRIMARY KEY,
    MaKhu VARCHAR(10),
    TenPhong NVARCHAR(20),
    SLToiDa INT,
    TrangThai BOOLEAN,
    TrangThaiThue BOOLEAN,
    SoLuongHienTai INT,
    FOREIGN KEY (MaKhu) REFERENCES Khu(MaKhu)
);


-- Bảng thiết bị
CREATE TABLE ThietBi (
	MaTB VARCHAR(10) PRIMARY KEY,
    TenTB VARCHAR(20),
    SoLuong int,
    TinhTrang BOOLEAN,
    NgayMua DATETIME,
    Gia INT
    
);

-- bảng thiết bị phòng

CREATE TABLE ThietBi_Phong (
	MaTB VARCHAR(10), -- MaTB : MÃ thiết bị
    MaPT VARCHAR(10), -- MaPT : mã phòng thuê
    NgayCap DATETIME,
    SoLuong INT,
    TinhTrang BOOLEAN,
    PRIMARY KEY (MaTB,MaPT),
    FOREIGN KEY (MaTB) REFERENCES ThietBi(MaTB),
    FOREIGN KEY (MaPT) REFERENCES PhongTro(MaPT)
);

-- bảng hóa đơn điện

CREATE TABLE HD_Dien (
	MaHDDien VARCHAR(10) PRIMARY KEY,
    MaPT VARCHAR(10),
    ChiSoCu INT,
    ChiSoMoi INT,
    SoKWTieuThu INT,
    TongTien INT,
    FOREIGN KEY (MaPT) REFERENCES PhongTro(MaPT)
);

-- bảng hóa đơn nước

CREATE TABLE HD_Nuoc (
	MaHDNuoc VARCHAR(10) PRIMARY KEY,
    MaPT VARCHAR(10),
    ChiSoCu INT,
    ChiSoMoi INT,
    SoM3TieuThu INT, -- số m3 tiêu thụ
    TongTien INT,
    FOREIGN KEY (MaPT) REFERENCES PhongTro(MaPT)
);
-- bảng khách trọ

CREATE TABLE KhachTro (
	MaKT VARCHAR(10) PRIMARY KEY,
    MaPT VARCHAR(10),
    HoTen VARCHAR(50),
    NgaySinh DATETIME,
    CCCD VARCHAR(12),
    GioiTinh VARCHAR(5),
    QueQuan VARCHAR(50),
    SDT VARCHAR(10),
    FOREIGN KEY (MaPT) REFERENCES PhongTro(MaPT)
);

-- bảng hợp đồng thuê
CREATE TABLE HopDongThue (
	MaHDT VARCHAR(10) PRIMARY KEY,
    MaKT VARCHAR(10),
    NgayLap DATETIME,
    TrangThai BOOLEAN,
    TienCoc INT,
    DaTraCoc BOOLEAN,
    FOREIGN KEY (MaKT) REFERENCES KhachTro(MaKT)
);

-- bảng dịch vụ

CREATE TABLE DichVu (
	MaDV VARCHAR(10) PRIMARY KEY,
    TenDV VARCHAR(50),
    DonGia INT,
    DonViTinh VARCHAR(20)
);

-- bảng dịch vụ phòng

CREATE TABLE DichVu_Phong (
	MaDV VARCHAR(10),
    MaPT VARCHAR(10),
    ThoiGianTao DATETIME,
    TrangThai BOOLEAN,
    PRIMARY KEY (MaDV, MaPT, ThoiGianTao),
    FOREIGN KEY (MaDV) REFERENCES DichVu(MaDV),
    FOREIGN KEY (MaPT) REFERENCES PhongTro(MaPT)
);

-- bảng thông tin thanh toán
CREATE TABLE ThongTinThanhToan (
    MaTT VARCHAR(10) PRIMARY KEY,
    MaKT VARCHAR(10),
    MaPT VARCHAR(10),
    ThangNam DATE,
    TienPhong INT,
    TienDien INT,
    TienNuoc INT,
    TienDichVu INT,
    TongTien INT,
    DaThanhToan BOOLEAN,
    NgayThanhToan DATE,
    FOREIGN KEY (MaKT) REFERENCES KhachTro(MaKT),
    FOREIGN KEY (MaPT) REFERENCES PhongTro(MaPT)
);


-- =====================
INSERT INTO NguoiDung (TenDangNhap, MatKhau) VALUES
('admin', 'admin123'),
('user1', 'password1'),
('user2', 'password2'),
('user3', 'pass123'),
('user4', 'hello456');
-- bang XacThuc
-- Dữ liệu mẫu cho bảng XacThuc dùng TenDangNhap (cấu trúc cũ)
INSERT INTO XacThuc (IdNguoiDung, MaXacThuc) VALUES
(1, 'ABC123'),
(2, 'XYZ789'),
(3, 'LMN456'),
(4, 'DEF111'),
(5, 'GHI222');

-- bang khu
INSERT INTO Khu (MaKhu, TenKhu, GiaTien) VALUES
('K001', 'Khu A', 2500000),
('K002', 'Khu B', 3000000),
('K003', 'Khu C', 2800000),
('K004', 'Khu D', 3200000),
('K005', 'Khu E', 2700000);

-- bang phong tro
INSERT INTO PhongTro (MaPT, MaKhu, TenPhong, SLToiDa, TrangThai, TrangThaiThue, SoLuongHienTai) VALUES
('P001', 'K001', 'Phòng 101', 3, TRUE, FALSE, 0),
('P002', 'K001', 'Phòng 102', 3, TRUE, TRUE, 3),
('P003', 'K002', 'Phòng 201', 2, TRUE, TRUE, 1),
('P004', 'K003', 'Phòng 301', 2, FALSE, FALSE, 0),
('P005', 'K004', 'Phòng 401', 2, TRUE, TRUE, 2);

-- bang thiet bi
INSERT INTO ThietBi (MaTB, TenTB, SoLuong, TinhTrang, NgayMua, Gia) VALUES
('TB01', 'Quạt', 10, TRUE, '2023-01-01', 300000),
('TB02', 'Máy lạnh', 5, TRUE, '2023-06-01', 8000000),
('TB03', 'Tivi', 4, FALSE, '2022-05-15', 6000000),
('TB04', 'Bàn học', 8, TRUE, '2024-03-10', 700000),
('TB05', 'Ghế', 10, TRUE, '2024-04-20', 400000);

-- bang thiet bi phong
INSERT INTO ThietBi_Phong (MaTB, MaPT, NgayCap, SoLuong, TinhTrang) VALUES
('TB01', 'P001', '2024-01-01', 1, TRUE),
('TB02', 'P002', '2024-01-01', 1, TRUE),
('TB03', 'P002', '2024-01-01', 1, FALSE),
('TB04', 'P003', '2024-01-01', 1, TRUE),
('TB05', 'P005', '2024-01-01', 2, TRUE);

-- bang dich vu
INSERT INTO DichVu (MaDV, TenDV, DonGia, DonViTinh) VALUES
('DV01', 'Internet', 100000, 'tháng'),
('DV02', 'Giặt ủi', 50000, 'lần'),
('DV03', 'Vệ sinh phòng', 30000, 'lần'),
('DV04', 'Nước uống', 20000, 'thùng'),
('DV05', 'Gửi xe', 80000, 'tháng');

-- bang dich vu phong
INSERT INTO DichVu_Phong (MaDV, MaPT, ThoiGianTao, TrangThai) VALUES
('DV01', 'P001', '2025-06-01', TRUE),
('DV02', 'P002', '2025-06-05', TRUE),
('DV03', 'P003', '2025-06-10', TRUE),
('DV04', 'P004', '2025-06-11', FALSE),
('DV05', 'P005', '2025-06-12', TRUE);

-- bang hd dien
INSERT INTO HD_Dien (MaHDDien, MaPT, ChiSoCu, ChiSoMoi, SoKWTieuThu, TongTien) VALUES
('D001', 'P001', 100, 120, 20, 60000),
('D002', 'P002', 150, 180, 30, 90000),
('D003', 'P003', 200, 230, 30, 90000),
('D004', 'P004', 50, 60, 10, 30000),
('D005', 'P005', 300, 340, 40, 120000);

-- bang hd nuoc
INSERT INTO HD_Nuoc (MaHDNuoc, MaPT, ChiSoCu, ChiSoMoi, SoM3TieuThu, TongTien) VALUES
('N001', 'P001', 100, 110, 10, 50000),
('N002', 'P002', 110, 125, 15, 75000),
('N003', 'P003', 90, 100, 10, 50000),
('N004', 'P004', 70, 80, 10, 50000),
('N005', 'P005', 50, 60, 10, 50000);

-- bang khach tro
INSERT INTO KhachTro (MaKT, MaPT, HoTen, NgaySinh, CCCD, GioiTinh, QueQuan, SDT) VALUES
('KT01', 'P002', 'Nguyen Van A', '2000-01-01', '123456789', 'Nam', 'Ha Noi', '0909123456'),
('KT02', 'P002', 'Tran Thi B', '1999-05-20', '987654321', 'Nu', 'Da Nang', '0911222333'),
('KT03', 'P003', 'Le Van C', '1998-03-15', '456789123', 'Nam', 'Hai Phong', '0933445566'),
('KT04', 'P005', 'Pham Thi D', '2001-07-25', '321654987', 'Nu', 'Hue', '0966778899'),
('KT05', 'P005', 'Vo Van E', '1997-11-11', '654987321', 'Nam', 'Can Tho', '0977554433');

-- bang HD nuoc
INSERT INTO HD_Nuoc (MaHDNuoc, MaPT, ChiSoCu, ChiSoMoi, SoM3TieuThu, TongTien) VALUES
('N001', 'P001', 100, 110, 10, 50000),
('N002', 'P002', 110, 125, 15, 75000),
('N003', 'P003', 90, 100, 10, 50000),
('N004', 'P004', 70, 80, 10, 50000),
('N005', 'P005', 50, 60, 10, 50000);

-- bang hop dong thue
INSERT INTO HopDongThue (MaHDT, MaKT, NgayLap, TrangThai, TienCoc, DaTraCoc) VALUES
('HDT01', 'KT01', '2025-06-01', TRUE, 1000000, TRUE),
('HDT02', 'KT02', '2025-06-02', TRUE, 1000000, FALSE),
('HDT03', 'KT03', '2025-06-03', TRUE, 800000, TRUE),
('HDT04', 'KT04', '2025-06-04', FALSE, 1000000, FALSE),
('HDT05', 'KT05', '2025-06-05', TRUE, 1200000, TRUE);

-- bang thông tin thanh toán 
INSERT INTO ThongTinThanhToan (MaTT, MaKT, MaPT, ThangNam, TienPhong, TienDien, TienNuoc, TienDichVu, TongTien, DaThanhToan, NgayThanhToan) VALUES
('TT01', 'KT01', 'P002', '2025-06-01', 3000000, 90000, 75000, 100000, 3265000, TRUE, '2025-06-15'),
('TT02', 'KT02', 'P002', '2025-06-01', 3000000, 90000, 75000, 50000, 3225000, FALSE, NULL),
('TT03', 'KT03', 'P003', '2025-06-01', 2800000, 90000, 50000, 30000, 2970000, TRUE, '2025-06-12'),
('TT04', 'KT04', 'P005', '2025-06-01', 3200000, 120000, 50000, 80000, 3450000, FALSE, NULL),
('TT05', 'KT05', 'P005', '2025-06-01', 3200000, 120000, 50000, 80000, 3450000, TRUE, '2025-06-17');

