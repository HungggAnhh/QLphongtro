/* @refresh reset */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import BASE_URL from "../config";

const ctx = createContext(null);

export function AppProvider({ children }) {
  const [baiDang, setBaiDang] = useState([]);
  const [phongTro, setPhongTro] = useState([]);
  const [khachTro, setKhachTro] = useState([]);
  const [thanhToan, setThanhToan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ac = new AbortController();

    const safeJSON = async (res) => {
      if (!res || !res.ok) return [];
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        // ghi log 200~HTML để biết BASE_URL sai
        const text = await res.text();
        console.error("Non-JSON response:", text.slice(0, 300));
        return [];
      }
      return res.json();
    };

    async function load() {
      try {
        const init = { headers: { Accept: "application/json" }, signal: ac.signal };

        const [bdRes, ptRes, ktRes, ttRes] = await Promise.all([
          fetch(`${BASE_URL}/api/bai-dang/all-product`, init).catch(() => null),
          fetch(`${BASE_URL}/api/phong-tro`, init).catch(() => null),
          fetch(`${BASE_URL}/api/khach-tro`, init).catch(() => null),
          fetch(`${BASE_URL}/api/thanh-toan`, init).catch(() => null),
        ]);

        const [bd, pt, kt, tt] = await Promise.all([
          safeJSON(bdRes),
          safeJSON(ptRes),
          safeJSON(ktRes),
          safeJSON(ttRes),
        ]);

        setBaiDang(Array.isArray(bd) ? bd : bd?.content ?? []);
        setPhongTro(Array.isArray(pt) ? pt : []);
        setKhachTro(Array.isArray(kt) ? kt : []);
        setThanhToan(Array.isArray(tt) ? tt : []);
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => ac.abort();
  }, []);

  const value = useMemo(
    () => ({ baiDang, phongTro, khachTro, thanhToan, loading }),
    [baiDang, phongTro, khachTro, thanhToan, loading]
  );

  return <ctx.Provider value={value}>{children}</ctx.Provider>;
}

export function useApp() {
  const value = useContext(ctx);
  if (!value) throw new Error("useApp must be used within <AppProvider>");
  return value;
}
