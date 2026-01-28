let nameBook = prompt("Nhập tên sách:"); 
let author = prompt("Nhập tên tác giả:");
let publishedYear = parseInt(prompt("Năm xuất bản:")) ; 
let costBook =parseFloat(prompt("Giá tiền:")) ; 
let quantityBook =parseInt( prompt("Nhập số lượng sách:")); 

nameBook = nameBook.trim(); 
author = author.toUpperCase(); 
let randomNumber = Math.floor(Math.random() * 1000)+1;
let idBook = author.trim().slice(0,3) + publishedYear +"-" + randomNumber; 
let ageBook = 2026 -publishedYear; 
let totalCost = Number(costBook)*Number(quantityBook); 
console.log("Phiếu Nhập Kho--");
console.log("Mã sách:"+idBook);
console.log("Tên sách:"+nameBook);
console.log("Tên tác giả:"+author);
console.log("Năm xuất bản:" +publishedYear);
console.log("Tuổi của sách:"+ageBook);
console.log("Tổng số tiền sách:"+totalCost+"VNĐ");












