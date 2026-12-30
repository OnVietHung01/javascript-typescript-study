// bai-02-bien-kieu-du-lieu/bt1-forgot-password.js
const baseUrl = "https://crm.anhtester.com/";
const forgotPasswordUrl = "admin/authentication/forgot_password";
const fullForgotPasswordUrl = `${baseUrl}${forgotPasswordUrl}`;

// lấy giá trị thô từ trang
const titleTab = "Perfex CRM | Anh Tester Demo - Login";
const rawTitle = "\n            Forgot Password        ";
const rawButton = "\n                    Confirm                ";

// Làm sạch các giá trị thô bằng cách loại bỏ khoảng trắng thừa
const cleanedTitle = rawTitle.trim();
const cleanedButton = rawButton.trim();

// In ra URL đầy đủ của trang "Forgot Password"
console.log("Forgot Password URL: ", fullForgotPasswordUrl);
// In ra tiêu đề trang đã được làm sạch
console.log("Cleaned Title: ", cleanedTitle);
// In ra nút đã được làm sạch
console.log("Cleaned Button: ", cleanedButton);
// In ra độ dài của các chuỗi thô và chuỗi đã được làm sạch
console.log(
  `Tiêu đề trên trang: ${rawTitle.length} ký tự -> ${cleanedTitle.length} ký tự: "${cleanedTitle}"`,
);
console.log(
  `Chữ trên nút      : ${rawButton.length} ký tự -> ${cleanedButton.length} ký tự: "${cleanedButton}"`,
);

// So sánh các giá trị đã được làm sạch với các giá trị mong đợi
const heading = cleanedTitle;
const isHeadingCorrect = heading === "Forgot Password";

//Kiểm tra xem tiêu đề có chứa từ "Forgot" hay không
const isTitleHasForgot = cleanedTitle.includes("Forgot");

// In ra kết quả so sánh
console.log(`So sánh tiêu đề: ${isHeadingCorrect}`);

// In ra kết quả kiểm tra từ "Forgot" trong tiêu đề
console.log(`Tiêu đề có chứa "Forgot": ${isTitleHasForgot}`);

/* Kết quả: Trang "Forgot Password" có thể được nhận diện bằng tiêu đề tab, 
nhưng việc kiểm tra nội dung trang (như tiêu đề chính và nút) sẽ cung cấp thông tin chính xác hơn về trang hiện tại. */
