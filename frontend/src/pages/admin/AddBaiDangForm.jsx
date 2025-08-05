import React, { useState } from "react";
import axios from "axios";

const AddBaiDangForm = () => {
  const [formData, setFormData] = useState({
    maPt: "",
    idNguoiDung: "",
    moTa: "",
    tienNghi: "",
  });

  const [files, setFiles] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const multipartForm = new FormData();
      multipartForm.append(
        "data",
        new Blob([JSON.stringify(formData)], { type: "application/json" })
      );

      for (let i = 0; i < files.length; i++) {
        multipartForm.append("files", files[i]);
      }

      const res = await axios.post(
        "http://localhost:8080/api/bai-dang",
        multipartForm,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Đăng bài thành công!");
      console.log(res.data);
    } catch (err) {
      console.error("Lỗi đăng bài:", err);
      alert("Đăng bài thất bại!");
    }
  };

  return (
    <div className="container mt-4">
      <h3>📝 Thêm bài đăng phòng trọ</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Mã phòng (maPt)</label>
          <input
            type="text"
            name="maPt"
            value={formData.maPt}
            onChange={handleChange}
            className="form-control"
            placeholder="P001, P002..."
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">ID người đăng (idNguoiDung)</label>
          <input
            type="number"
            name="idNguoiDung"
            value={formData.idNguoiDung}
            onChange={handleChange}
            className="form-control"
            placeholder="1, 2, 3..."
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Mô tả</label>
          <textarea
            name="moTa"
            value={formData.moTa}
            onChange={handleChange}
            className="form-control"
            rows="3"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Tiện nghi</label>
          <input
            type="text"
            name="tienNghi"
            value={formData.tienNghi}
            onChange={handleChange}
            className="form-control"
            placeholder="Wifi, điều hòa, máy giặt..."
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Hình ảnh (chọn nhiều)</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="form-control"
            multiple
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Thêm bài đăng
        </button>
      </form>
    </div>
  );
};

export default AddBaiDangForm;
