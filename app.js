// ------1-Masala------
// const users = [
//   { name: "Ali", age: 25 },
//   { name: "Laylo", age: 22 },
//   { name: "Vali", age: 28 }
// ];

// users.forEach(user => {
//   console.log(user.name + " - " + user.age + " yosh");
// });
// forEach array ichidagi har bitta elementni bittalab aylanib chiqadi va unga berilgan funksiyani bajaradi


// ------2-Masala------
// const numbers = [1, 2, 3, 4, 5];
// let doubled = [];

// numbers.forEach(num => {
//   doubled.push(num * 2);
// });
// console.log(doubled); 
//  num elementini 2 ga ko'paytirib doubled arrayiga push qildim va natijada yangi array hosil bo'ldi


// ------3-Masala------
// const products = [
//   { name: "Olma", price: 5000 },
//   { name: "Nok", price: 8000 },
//   { name: "Anor", price: 12000 }
// ];
// const newProducts = products.map(prod => {
//   return {
//     name: prod.name,
//     price: prod.price * 1.2
//   };
// });
// console.log(newProducts);
// products arrayidagi har bir elementni 1.2 ga ko'paytirib yangi array hosil qildim

// -----------------------------4-Masala--------------------------------------
// const students = [
//   { name: "Ahror", grades: [85, 90, 78] },
//   { name: "Nodira", grades: [92, 88, 95] }
// ];

// const result = students.map(student => {
//   return {
//     name: student.name,
//     grades: student.grades.join(', ' )
//   };
// }); 
// console.log(result);
// baholarni vergul blan ajratdim string ichida 

// -----------------------------5-Masala--------------------------------------
// const people = [
//   { name: "Ali", age: 18 },
//   { name: "Bobur", age: 25 },
//   { name: "Guli", age: 17 },
//   { name: "Davron", age: 30 }
// ];

// const adults = people.filter(person => {
//   return person.age > 20;
// });
// console.log(adults); 
// people arrayidagi yosh 20 dan katta bo'lganlarni filtrlab yangi array hosil qildim

// -----------------------------6-Masala--------------------------------------
// const inventory = [
//   { name: "Laptop", sold: true },
//   { name: "Telefon", sold: false },
//   { name: "Monitor", sold: true },
//   { name: "Sichqoncha", sold: false }
// ];

// const soldItems = inventory.filter(item => {
//   return item.sold === true;
// });
// console.log(soldItems);
// inventory arrayidagi sold qiymati true bo'lgan elementlarni filtrlab yangi array hosilboldi

// -----------------------------7-Masala--------------------------------------
// const users2 = [
//   { id: 1, name: "Ali", email: "ali@mail.com" },
//   { id: 2, name: "Bobur", email: "bobur@mail.com" },
//   { id: 3, name: "Guli", email: "guli@mail.com" }
// ];

// const searchEmail = "bobur@mail.com";
// const user = users2.find(usr => {
//   return usr.email === searchEmail;
// });
// console.log(user);
//  users2 arrayidagi email qiymati searchEmail ga teng bo'lgan elementni topib yangi obyekt hosil qildim

// -----------------------------8-Masala--------------------------------------
// const products2 = [
//   { id: 101, name: "Kitob", category: "O'qish" },
//   { id: 102, name: "Daftar", category: "Yozish" },
//   { id: 103, name: "Qalam", category: "Yozish" }
// ];

// const targetId = 102;

// const product = products2.find(prod => {
//   return prod.id === targetId;
// });
// console.log(product); 
// products2 arrayidagi id qiymati targetId ga teng bo'lgan elementni topib yangi obyekt hosil qildim

// -----------------------------9-Masala--------------------------------------
// const scores = [85, 72, 68, 90, 75];
// const passing = 60;


// const allPassed = scores.every(scr => {
//   return scr >= passing;
// });
// console.log(allPassed); 
// scores arrayidagi har bir element passing qiymatidan katta yoki teng ekanligini tekshirib natijani allPassedga saqladim 

// -----------------------------10-Masala--------------------------------------
// const items = [
//   { name: "Kitob", stock: 5 },
//   { name: "Qalam", stock: 0 },
//   { name: "Daftar", stock: 3 }
// ];

// const inStock = items.every(itm => {
//   return itm.stock > 0;
// });
// console.log(inStock);
//  har bir elementning stock qiymati 0 dan katta ekanligini tekshirib natijani inStock ga saqladim 

// -----------------------------11-Masala--------------------------------------
// const students2 = [
//   { name: "Ali", score: 75 },
//   { name: "Bobur", score: 88 },
//   { name: "Guli", score: 92 }
// ];

// const hasExcellent = students2.some(stdnt => {
//   return stdnt.score >= 90;
// });
// console.log(hasExcellent);
// har bir elementning score qiymati 90 dan katta yoki teng ekanligini tekshirib natijani hasExcellent ga saqladim natijada true chqdi

// -----------------------------12-Masala--------------------------------------
// const responses = [
//   { id: 1, status: "success" },
//   { id: 2, status: "success" },
//   { id: 3, status: "error" },
//   { id: 4, status: "success" }
// ];

// const hasError = responses.some(rsp => {
//   return rsp.status === "error";
// });
// console.log(hasError);
// har bir elementning status qiymati error ga teng ekanligini tekshirib natijani hasError ga saqladim 

// -----------------------------13-Masala--------------------------------------
// const products3 = [
//   { name: "Laptop", price: 50000 },
//   { name: "Qalam", price: 1000 },
//   { name: "Monitor", price: 20000 },
//   { name: "Daftar", price: 2000 }
// ];

// const expensiveNames = products3
//   .filter(function(prod) {
//     return prod.price > 10000;
//   })
//   .map(function(prod) {
//     return prod.name;
//   });
// console.log(expensiveNames);
// price qiymati 10000 dan katta bo'lgan elementlarni filtrlab ularning name qiymatlarini yangi array hosil qildim 

// -----------------------------14-Masala--------------------------------------
// const users3 = [
//   { id: 1, name: "Ali" },
//   { id: 2, name: "Bobur" }
// ];

// const articles = [
//   { id: 101, userId: 1, title: "Dasturlash" },
//   { id: 102, userId: 2, title: "Dizayn" },
//   { id: 103, userId: 1, title: "Web" }
// ];

// const aliUser = users3.find(u => {
//   return u.name === "Ali";
// });

// const aliArticles = articles.filter( a => {
//   return a.userId === aliUser.id;
// });
// console.log(aliArticles);
//  name qiymati "Ali" ga teng bo'lgan elementni topib uning idsini aliUser ga saqladim keyin articles arrayidagi userId qiymati aliUser.id ga teng bo'lgan elementlarni filtrlab natijani aliArticles ga saqladim 

// -----------------------------15-Masala--------------------------------------
// const students3 = [
//   { name: "Ali", grades: [85, 90, 78] },
//   { name: "Bobur", grades: [92, 88, 95] },
//   { name: "Guli", grades: [70, 65, 68] }
// ];

// let studentAverages = [];

// students3.forEach(student => {
//   let sum = 0;
//   student.grades.forEach(grade => {
//     sum += grade;
//   });

//   let avg = sum / student.grades.length;

//   studentAverages.push({
//     name: student.name,
//     average: avg
//   });
// });

// const topStudents = studentAverages
//   .filter(student => {
//     return student.average > 80;
//   })
//   .map(student => {
//     return student.name;
//   });
// console.log(topStudents);
//har bir studentning grades arrayidagi baholarni yig'indisini hisoblab o'rtachasini topib va studentAverages arrayiga name va average qiymatlarini push qilib keyin studentAverages arrayidan average qiymati 80 dan katta bo'lgan studentlarni filtrlab ularning name qiymatlarini yangi array hosil qildim 