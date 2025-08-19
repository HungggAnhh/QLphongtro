-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: qlphongtro
-- ------------------------------------------------------
-- Server version	8.0.42
create 

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `bai_dang`
--

DROP TABLE IF EXISTS `bai_dang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bai_dang` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ma_phong` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ma_khu` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ten_phong` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dia_chi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kich_thuoc` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `loai_phong` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `wc_rieng` tinyint(1) DEFAULT NULL,
  `mo_ta` text COLLATE utf8mb4_unicode_ci,
  `tien_nghi` text COLLATE utf8mb4_unicode_ci,
  `gia_tien` int DEFAULT NULL,
  `ten_nguoi_lien_he` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `so_dien_thoai` varchar(15) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `trang_thai` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_dang` date DEFAULT NULL,
  `ten_nguoi_dang` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bai_dang`
--

LOCK TABLES `bai_dang` WRITE;
/*!40000 ALTER TABLE `bai_dang` DISABLE KEYS */;
INSERT INTO `bai_dang` VALUES (1,NULL,NULL,NULL,NULL,NULL,NULL,0,'','1',0,NULL,NULL,NULL,NULL,'2025-08-05',NULL),(2,NULL,NULL,NULL,NULL,NULL,NULL,0,'','1',0,NULL,NULL,NULL,NULL,'2025-08-05',NULL),(3,NULL,NULL,NULL,NULL,NULL,NULL,0,'','1',0,NULL,NULL,NULL,NULL,'2025-08-05',NULL),(4,NULL,NULL,NULL,NULL,NULL,NULL,0,'','1',0,NULL,NULL,NULL,NULL,'2025-08-05',NULL),(5,NULL,NULL,NULL,NULL,NULL,NULL,0,'s','1',0,NULL,NULL,NULL,NULL,'2025-08-12',NULL);
/*!40000 ALTER TABLE `bai_dang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `dich_vu`
--

DROP TABLE IF EXISTS `dich_vu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dich_vu` (
  `ma_dv` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ten_dv` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `don_gia` int DEFAULT NULL,
  `don_vi_tinh` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ma_dv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dich_vu`
--

LOCK TABLES `dich_vu` WRITE;
/*!40000 ALTER TABLE `dich_vu` DISABLE KEYS */;
INSERT INTO `dich_vu` VALUES ('','',0,''),('DV01','Internet',100000,'tháng'),('DV02','Giặt ủi',50000,'lần'),('DV03','Vệ sinh phòng',30000,'lần'),('DV04','Nước uống',20000,'thùng'),('DV05','Gửi xe',80000,'tháng');
/*!40000 ALTER TABLE `dich_vu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `dich_vu_phong`
--

DROP TABLE IF EXISTS `dich_vu_phong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dich_vu_phong` (
  `ma_dv` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `thoi_gian_tao` datetime NOT NULL,
  `trang_thai` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`ma_dv`,`ma_pt`,`thoi_gian_tao`),
  KEY `ma_pt` (`ma_pt`),
  CONSTRAINT `dich_vu_phong_ibfk_1` FOREIGN KEY (`ma_dv`) REFERENCES `dich_vu` (`ma_dv`),
  CONSTRAINT `dich_vu_phong_ibfk_2` FOREIGN KEY (`ma_pt`) REFERENCES `phong_tro` (`ma_pt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dich_vu_phong`
--

LOCK TABLES `dich_vu_phong` WRITE;
/*!40000 ALTER TABLE `dich_vu_phong` DISABLE KEYS */;
INSERT INTO `dich_vu_phong` VALUES ('DV01','P001','2025-06-01 00:00:00',1),('DV02','P002','2025-06-05 00:00:00',1),('DV03','P003','2025-06-10 00:00:00',1),('DV04','P004','2025-06-11 00:00:00',0),('DV05','P005','2025-06-12 00:00:00',1);
/*!40000 ALTER TABLE `dich_vu_phong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hinh_anh_bai_dang`
--

DROP TABLE IF EXISTS `hinh_anh_bai_dang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hinh_anh_bai_dang` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_bai_dang` int DEFAULT NULL,
  `ten_file_anh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `id_bai_dang` (`id_bai_dang`),
  CONSTRAINT `hinh_anh_bai_dang_ibfk_1` FOREIGN KEY (`id_bai_dang`) REFERENCES `bai_dang` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hinh_anh_bai_dang`
--

LOCK TABLES `hinh_anh_bai_dang` WRITE;
/*!40000 ALTER TABLE `hinh_anh_bai_dang` DISABLE KEYS */;
INSERT INTO `hinh_anh_bai_dang` VALUES (1,5,'1754992465775_bd4f14ac632e6526e64457.gif');
/*!40000 ALTER TABLE `hinh_anh_bai_dang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hoa_don_dien`
--

DROP TABLE IF EXISTS `hoa_don_dien`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hoa_don_dien` (
  `ma_hd_dien` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `chi_so_cu` int DEFAULT NULL,
  `chi_so_moi` int DEFAULT NULL,
  `so_kw_tieu_thu` int DEFAULT NULL,
  `tong_tien` int DEFAULT NULL,
  PRIMARY KEY (`ma_hd_dien`),
  KEY `ma_pt` (`ma_pt`),
  CONSTRAINT `hoa_don_dien_ibfk_1` FOREIGN KEY (`ma_pt`) REFERENCES `phong_tro` (`ma_pt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hoa_don_dien`
--

LOCK TABLES `hoa_don_dien` WRITE;
/*!40000 ALTER TABLE `hoa_don_dien` DISABLE KEYS */;
INSERT INTO `hoa_don_dien` VALUES ('D001','P001',100,120,20,60000),('D002','P002',150,180,30,90000),('D003','P003',200,230,30,90000),('D004','P004',50,60,10,30000),('D005','P005',300,340,40,120000);
/*!40000 ALTER TABLE `hoa_don_dien` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hoa_don_nuoc`
--

DROP TABLE IF EXISTS `hoa_don_nuoc`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hoa_don_nuoc` (
  `ma_hd_nuoc` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `chi_so_cu` int DEFAULT NULL,
  `chi_so_moi` int DEFAULT NULL,
  `so_m3_tieu_thu` int DEFAULT NULL,
  `tong_tien` int DEFAULT NULL,
  PRIMARY KEY (`ma_hd_nuoc`),
  KEY `ma_pt` (`ma_pt`),
  CONSTRAINT `hoa_don_nuoc_ibfk_1` FOREIGN KEY (`ma_pt`) REFERENCES `phong_tro` (`ma_pt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hoa_don_nuoc`
--

LOCK TABLES `hoa_don_nuoc` WRITE;
/*!40000 ALTER TABLE `hoa_don_nuoc` DISABLE KEYS */;
INSERT INTO `hoa_don_nuoc` VALUES ('N001','P001',100,110,10,50000),('N002','P002',110,125,15,75000),('N003','P003',90,100,10,50000),('N004','P004',70,80,10,50000),('N005','P005',50,60,10,50000);
/*!40000 ALTER TABLE `hoa_don_nuoc` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hop_dong_thue`
--

DROP TABLE IF EXISTS `hop_dong_thue`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hop_dong_thue` (
  `ma_hdt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_kt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_lap` datetime DEFAULT NULL,
  `trang_thai` tinyint(1) DEFAULT NULL,
  `tien_coc` int DEFAULT NULL,
  `da_tra_coc` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`ma_hdt`),
  KEY `ma_kt` (`ma_kt`),
  CONSTRAINT `hop_dong_thue_ibfk_1` FOREIGN KEY (`ma_kt`) REFERENCES `khach_tro` (`ma_kt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hop_dong_thue`
--

LOCK TABLES `hop_dong_thue` WRITE;
/*!40000 ALTER TABLE `hop_dong_thue` DISABLE KEYS */;
INSERT INTO `hop_dong_thue` VALUES ('HDT01','KT01',NULL,0,NULL,NULL),('HDT02','KT02','2025-06-02 00:00:00',1,1000000,0),('HDT03','KT03','2025-06-03 00:00:00',1,800000,1),('HDT04','KT04','2025-06-04 00:00:00',0,1000000,0),('HDT05','KT05','2025-06-05 00:00:00',1,1200000,1),('HDT06','KT04','2025-07-06 00:00:00',1,15100,1);
/*!40000 ALTER TABLE `hop_dong_thue` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `khach_tro`
--

DROP TABLE IF EXISTS `khach_tro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `khach_tro` (
  `ma_kt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ho_ten` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_sinh` datetime DEFAULT NULL,
  `cccd` varchar(12) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gioi_tinh` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `que_quan` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sdt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ma_kt`),
  KEY `ma_pt` (`ma_pt`),
  CONSTRAINT `khach_tro_ibfk_1` FOREIGN KEY (`ma_pt`) REFERENCES `phong_tro` (`ma_pt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `khach_tro`
--

LOCK TABLES `khach_tro` WRITE;
/*!40000 ALTER TABLE `khach_tro` DISABLE KEYS */;
INSERT INTO `khach_tro` VALUES ('KT01','P005','Nguyen Van AA','2000-01-01 00:00:00','123456789','Nam','Ha Noi','0909123456'),('KT02','P002','Tran Thi B','1999-05-20 00:00:00','987654321','Nu','Da Nang','0911222333'),('KT03','P003','Le Van C','1998-03-15 00:00:00','456789123','Nam','Hai Phong','0933445566'),('KT04','P005','Pham Thi D','2001-07-25 00:00:00','321654987','Nu','Hue','0966778899'),('KT05','P005','Vo Van E','1997-11-11 00:00:00','654987321','Nam','Can Tho','0977554433');
/*!40000 ALTER TABLE `khach_tro` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `khu`
--

DROP TABLE IF EXISTS `khu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `khu` (
  `ma_khu` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ten_khu` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gia_tien` int DEFAULT NULL,
  PRIMARY KEY (`ma_khu`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `khu`
--

LOCK TABLES `khu` WRITE;
/*!40000 ALTER TABLE `khu` DISABLE KEYS */;
INSERT INTO `khu` VALUES ('K001','Khu A',2500000),('K002','Khu B',3000000),('K003','Khu C',2800000),('K004','Khu D',3200000),('K005','Khu E',2700000);
/*!40000 ALTER TABLE `khu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `nguoi_dung`
--

DROP TABLE IF EXISTS `nguoi_dung`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `nguoi_dung` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ten_dang_nhap` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mat_khau` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `vai_tro` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT 'Người dùng',
  PRIMARY KEY (`id`),
  UNIQUE KEY `ten_dang_nhap` (`ten_dang_nhap`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nguoi_dung`
--

LOCK TABLES `nguoi_dung` WRITE;
/*!40000 ALTER TABLE `nguoi_dung` DISABLE KEYS */;
INSERT INTO `nguoi_dung` VALUES (1,'admin','admin123','Quản trị'),(2,'user1','password1','Người dùng'),(3,'user2','password2','Người dùng'),(4,'user3','pass123','Người dùng'),(5,'user4','hello456','Người dùng'),(11,'dsfdfg','132435324','Quản trị'),(12,'325swte','2345324','Người dùng');
/*!40000 ALTER TABLE `nguoi_dung` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `phong_tro`
--

DROP TABLE IF EXISTS `phong_tro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `phong_tro` (
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_khu` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ten_phong` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sl_toi_da` int DEFAULT NULL,
  `trang_thai` tinyint(1) DEFAULT NULL,
  `trang_thai_thue` tinyint(1) DEFAULT NULL,
  `so_luong_hien_tai` int DEFAULT NULL,
  PRIMARY KEY (`ma_pt`),
  KEY `ma_khu` (`ma_khu`),
  CONSTRAINT `phong_tro_ibfk_1` FOREIGN KEY (`ma_khu`) REFERENCES `khu` (`ma_khu`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `phong_tro`
--

LOCK TABLES `phong_tro` WRITE;
/*!40000 ALTER TABLE `phong_tro` DISABLE KEYS */;
INSERT INTO `phong_tro` VALUES ('P001','K001','Phong test',3,1,0,0),('P002','K001','Phòng 102',3,1,1,3),('P003','K002','Phòng 201',2,1,1,1),('P004','K003','Phòng 301',2,0,0,0),('P005','K004','Phòng 401',2,1,1,2);
/*!40000 ALTER TABLE `phong_tro` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `thiet_bi`
--

DROP TABLE IF EXISTS `thiet_bi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `thiet_bi` (
  `ma_tb` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ten_tb` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `so_luong` int DEFAULT NULL,
  `tinh_trang` tinyint(1) DEFAULT NULL,
  `ngay_mua` datetime DEFAULT NULL,
  `gia` int DEFAULT NULL,
  PRIMARY KEY (`ma_tb`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `thiet_bi`
--

LOCK TABLES `thiet_bi` WRITE;
/*!40000 ALTER TABLE `thiet_bi` DISABLE KEYS */;
INSERT INTO `thiet_bi` VALUES ('TB01','Quạt',10,1,'2023-01-01 00:00:00',300000),('TB02','Máy lạnh',5,1,'2023-06-01 00:00:00',8000000),('TB03','Tivi',4,0,'2022-05-15 00:00:00',6000000),('TB04','Bàn học',8,1,'2024-03-10 00:00:00',700000),('TB05','Ghế',10,1,'2024-04-20 00:00:00',400000);
/*!40000 ALTER TABLE `thiet_bi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `thiet_bi_phong`
--

DROP TABLE IF EXISTS `thiet_bi_phong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `thiet_bi_phong` (
  `ma_tb` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ngay_cap` datetime DEFAULT NULL,
  `so_luong` int DEFAULT NULL,
  `tinh_trang` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`ma_tb`,`ma_pt`),
  KEY `ma_pt` (`ma_pt`),
  CONSTRAINT `thiet_bi_phong_ibfk_1` FOREIGN KEY (`ma_tb`) REFERENCES `thiet_bi` (`ma_tb`),
  CONSTRAINT `thiet_bi_phong_ibfk_2` FOREIGN KEY (`ma_pt`) REFERENCES `phong_tro` (`ma_pt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `thiet_bi_phong`
--

LOCK TABLES `thiet_bi_phong` WRITE;
/*!40000 ALTER TABLE `thiet_bi_phong` DISABLE KEYS */;
INSERT INTO `thiet_bi_phong` VALUES ('TB01','P001','2024-01-01 00:00:00',1,1),('TB02','P002','2024-01-01 00:00:00',1,1),('TB03','P002','2024-01-01 00:00:00',1,0),('TB04','P003','2024-01-01 00:00:00',1,1),('TB05','P005','2024-01-01 00:00:00',2,1);
/*!40000 ALTER TABLE `thiet_bi_phong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `thong_tin_thanh_toan`
--

DROP TABLE IF EXISTS `thong_tin_thanh_toan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `thong_tin_thanh_toan` (
  `ma_tt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ma_kt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ma_pt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `thang_nam` date DEFAULT NULL,
  `tien_phong` int DEFAULT NULL,
  `tien_dien` int DEFAULT NULL,
  `tien_nuoc` int DEFAULT NULL,
  `tien_dich_vu` int DEFAULT NULL,
  `tong_tien` int DEFAULT NULL,
  `da_thanh_toan` tinyint(1) DEFAULT NULL,
  `ngay_thanh_toan` date DEFAULT NULL,
  PRIMARY KEY (`ma_tt`),
  KEY `ma_kt` (`ma_kt`),
  KEY `ma_pt` (`ma_pt`),
  CONSTRAINT `thong_tin_thanh_toan_ibfk_1` FOREIGN KEY (`ma_kt`) REFERENCES `khach_tro` (`ma_kt`),
  CONSTRAINT `thong_tin_thanh_toan_ibfk_2` FOREIGN KEY (`ma_pt`) REFERENCES `phong_tro` (`ma_pt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `thong_tin_thanh_toan`
--

LOCK TABLES `thong_tin_thanh_toan` WRITE;
/*!40000 ALTER TABLE `thong_tin_thanh_toan` DISABLE KEYS */;
INSERT INTO `thong_tin_thanh_toan` VALUES ('TT03','KT03','P003','2025-06-01',2800000,90000,50000,30000,2970000,1,'2025-07-08'),('TT04','KT04','P005','2025-06-01',3200000,120000,50000,80000,3450000,0,'2025-07-08'),('TT05','KT05','P005','2025-06-01',3200000,120000,50000,80000,3450000,1,'2025-07-08');
/*!40000 ALTER TABLE `thong_tin_thanh_toan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `xac_thuc`
--

DROP TABLE IF EXISTS `xac_thuc`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `xac_thuc` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_nguoi_dung` int DEFAULT NULL,
  `ma_xac_thuc` varchar(6) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_nguoi_dung` (`id_nguoi_dung`),
  CONSTRAINT `xac_thuc_ibfk_1` FOREIGN KEY (`id_nguoi_dung`) REFERENCES `nguoi_dung` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `xac_thuc`
--

LOCK TABLES `xac_thuc` WRITE;
/*!40000 ALTER TABLE `xac_thuc` DISABLE KEYS */;
INSERT INTO `xac_thuc` VALUES (1,1,'ABC123'),(2,2,'XYZ789'),(3,3,'LMN456'),(4,4,'DEF111'),(5,5,'GHI222');
/*!40000 ALTER TABLE `xac_thuc` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-16 14:46:23
