// bai-02-bien-kieu-du-lieu/bt2-doi-ra-so.js
const chuoiSo1 = `  $2,400.00 `;
const chuoiSo2 = `3.600.000 ₫`;
const chuoiSo3 = "Showing 1 to 25 of 137 entries";

const chuyenDoiSangSo = Number(
  chuoiSo1.trim().replace("$", "").replaceAll(",", ""),
);

console.log(chuyenDoiSangSo, typeof chuyenDoiSangSo);

const chuyenDoiSangSo2 = Number(
  chuoiSo2.trim().replaceAll(".", "").replace("₫", ""),
);

console.log(chuyenDoiSangSo2, typeof chuyenDoiSangSo2);

const chuyenDoiSangSo3 = Number(
  chuoiSo3.split("of")[1].replace("entries", "").trim(),
);

console.log(chuyenDoiSangSo3, typeof chuyenDoiSangSo3);
