// Giữ phần tử xuất hiện TRƯỚC (first-wins)
export function uniqueByIdKeepFirst(arr) {
  const seen = new Set();
  const out = [];
  for (const item of arr || []) {
    const key = String(item?.id ?? "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

// Ưu tiên backend > sample (đưa backend trước để first-wins giữ backend)
export function mergePreferBackend(sample = [], backend = []) {
  // Gắn nhãn nguồn (tuỳ chọn để debug UI)
  const s = (sample || []).map(x => ({ ...x, __source: "sample" }));
  const b = (backend || []).map(x => ({ ...x, __source: "api" }));
  return uniqueByIdKeepFirst([...b, ...s]);
}
