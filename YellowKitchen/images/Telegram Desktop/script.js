
// console.log('Hello world');

// alert('Hello world');

// confirm('Hello world');

// O'zgaruvchilar / Qiymatlar

// O'zgruvchilar - o'zida malum bir qiymatni saqlovchi container desa ham boladi.

// let
// const
// var

// let ism = 'Boburbek';
// let yosh = 17;

// console.log(ism);
// console.log(yosh);


// Qiymatlar - malumotlar yoki malumotlar bo'lagi

// Malumot turlari (data types) - 2 xil boladi primitive / non primitive

// Primitive turdagi data typelar - 7 xil boladi

// 1. String - matn

// let ism = 'Boburbek';
// console.log(ism);

// 2. Number - son

// let yosh = 17;
// console.log(yosh);

// 3. Boolen - mantiqiy operator turi (true / false)

// let work = true;
// console.log(work);

// 4. Undifined - aniqlanmagan malumot turi

// let isUser;
// console.log(isUser);

// 5. Null - bosh qiymatga ega malumot turi

// let isUser = null;
// console.log(isUser);

// 6. Symbol - o'zgarmas qiymatga ega malumot turi

// let id = Symbol(589237);
// console.log(id);

// 7. BigInt - katta sonlarni saqlash uchun ishlatamiz

// let son = BigInt(58742358435723758423);
// console.log(son);

// Non primitive 

// 1. Object
// 2. Array
// 3. Function

// let firstName = true;
// console.log(typeof firstName);


// console.log(1 + 1 + true + false - 1 + true);

// let result = prompt('Ismingizni kiriting');
// let email = prompt('Emailingizni kiriting');

// console.log('Hello ' + result);
// console.log(email);

// let ism = 'Boburbek';
// let familya = 'Ismoilov';

// let result = ism + ' ' + familya
// console.log(result.length, result[9]);

// console.log(1 + 'asd');


// string methods 

// let email = 'iboburbek83@gmail.com';

// toUpperCase - hamma harfni katta qilib beradi
// toLowerCase - hamma harfni kichkina qilib beradi
// indexOf - harfni nechanchi indexda ekanligini bildiradi
// lastIndexOf - oxirgi harfni indexini olib beradi
// slice - ikki index ortasidagi harfni olib beradi 1 index yozilsa shu indexdan keyin hammasini olib beradi
// substr - indexdan boshlab nechta harf kerak bolsa shuni olib beradi
// charAt - bosh harfni olib beradi
// replace - harfni o'zgartirib beradi
// trim - bosh joylarni olib tashlaydi
// includes - harf bor yo'qligini tekshirib beradi

// console.log(email.includes('54'));


// Number methods

// +, -, *, /, ** - darajaga ko'tarib beradi, % - qoldigini hisoblab beradi
// toFixed() - sonni yaxlitlab beradi

// console.log(10 % 2);

// let son = 546.483
// console.log(son.toFixed());

// console.log('1 ' + '+ ' + '2 ' + '= ' + (1 + 2));

// let yosh = +prompt('Yoshingizni kiriting');

// alert(2025 - yosh + ' Yilsiz');

// let ism = prompt('Ismingizni kiriting');

// let birinchiHarf = ism.charAt().toUpperCase();
// let davomi = ism.slice(1).toLowerCase();

// let result = birinchiHarf + davomi

// alert('Hello ' + result);

// let son = +prompt('Son kiriting');

// alert(son + 1)

// Solishtirish operatorlari (==, ===, <, >, <=, >=, !-inkor operatori, ||-yoki, &&-va)

// == - tenglik belgisi
// === - data type gacha tekshiradi

// if(5 != 4) {
//     console.log('Shart bajarildi');
// } else {
//     console.log('ERROR');
// }


// || - shartda 1 ta to'g'ri javob bo'lsa ham true qaytaradi

// let parol = +prompt('Parolingizni kiriting');
// let login = +prompt('Loginingizni kiriting');

// if(parol == 123 || login == 123) {
//     console.log('Kabinetga kirdi');
// } else {
//     console.log('Nimadir xato');
// }

// && - shartda 1 ta noto'g'ri javob bo'lsa ham false qaytaradi

// let gmail = prompt('Gmailingizni kiriting');
// let fmail = prompt('Fmailingizni kiriting');

// if(gmail == 'java' && fmail == 'script') {
//     console.log('Malumot togri kiritildi');
// } else {
//     console.log('Notogri malumot');
// }

// ++son - prefix
// son++ - postfix

// ++ - increment
// -- - decrement

// let son = 1;
// console.log(son--);
// console.log(son);

// isNaN - raqam yoki matnligini aniqlab beradi

// console.log(isNaN('dfa'));

// let yosh = +prompt('Yoshingizni kiriting');

// if(yosh <= 15) {
//     console.log('oqishingiz kerak');
// } else if(yosh <= 30) {
//     console.log('Ishlashingiz kerak');
// } else if(yosh <= 45) {
//     console.log('Yotish kerak');
// } else {
//     console.log('error');
// }

 
// let son = +prompt("yoshinggizni kiriting")

// switch (son) {
//     case 15:
//         console.log('oqishingiz kerak');
//         break
//     case 30:
//         console.log('Ishlashingiz kerak');
//         break
//     case 45:
//         console.log('Yotish kerak');
//      break
//     default:
//         console.log("error");   
// }

// let son = 'fsaf';
// console.log(typeof Number(son));


// while, for - bir kodni takror takror ishlashi 

// let i = 10;

// while(i >= 0) {
//     console.log(i);
//     i--
// }

// let son = +prompt('6 + 2 = ');
                            
// let com = 8;

// while(son != com) {
//     son = +prompt('6 + 2 =  Yaxshilab oylab koring !');
// }

// let son = +prompt('Son');

// while(isNaN(son) || son == '') {
//     son = +prompt('Son kerak !');   
// }

// For

// for(let i = 0; i <= 100; i++) {
//     if(i == 50) {
//         continue
//     }
//     console.log(i);
// }

// let i = 0;
// while(i < 10) {
//     console.log(i);
//     i++
// }
// console.log(i);

// for(let i = 0; i < 10; i++) {
//     console.log(i);
// }
// console.log(i);


// 1*2*3*4 = 24

// let son = +prompt('Son kiriting');
// let f = 1;
// for(let i = 1; i <= son; i++) {
//     f *= i
//     console.log(f);
// }


// let son = +prompt('Son');

// Ternary operator

// son % 2 == 1 ?  console.log('Toq') : console.log('Juft')

// if(son % 2 == 1) {
//     console.log('Toq');
// } else {
//     console.log('Juft');
// }

// Block scope

// var x = 1;
// if(true) {
//     var x = 2
//     console.log(x);
// }
// console.log(x);

// while(true) {
//     let son = +prompt('Son yozing...')

//     while(isNaN(son) || son == '') {
//         son = +prompt('Son yozing...');
//     }
//     if(son % 2 == 1) {
//         console.log('Toq');
//     } else {
//         console.log('Juft');
//     }
// }


// Function - qayta-qayta kodni yozishni oldini olish uchun ishlatiladi

// Function 3 xil turi mavjud

// 1. Decloration function
// 2. Expression function
// 3. Arrow function

// 1. Decloration function

// function sayHello() {
//     console.log('Hello decloration function');
// }
// sayHello()

// 2. Expression function

// const sayHello = function() {
//     console.log('Hello expression function');
// }
// sayHello() 

// 3. Arrow function (strelkali funksiya () =>)

// const sayHello = () => {
//     console.log('Hello Arrow function');
// }
// sayHello()

// function isUser(a,b,c) {
//    return a + b + c
// }
// console.log(isUser(1, 2, 3));

// Arrow function
// const isUser = (a,b,c) => a + b + c
// console.log(isUser(2, 4, 6));

// Callback function - funksiya chaqirilgandan keyin yana ichida funksiya ishlatish

// function isUser(a) {
//     return a('Hello')
// }
// isUser(function(value) {
//     console.log(value);
// })

// Function - isUser()
// Methods - toUpperCase() - qiymatga o'zgarish kiritib beradi object ichida yaratilgan funksiya

// Math methods

// let son = 5.4;

// console.log(Math);

// random - randomni son chiqarib beradi
// floor - yaxlitlash uchun pastga tortadi
// ceil - yaxlitlash uchun balandga tortadi
// trunc - qoldig'ini olib tashlaydi
// round - matematik usulda hisoblab beradi

// ==================================== Object

// const obj = {
//     kalit: 'Qiymat',
// }

// const user = {
//     name: 'Boburbek',
//     age: 17,
//     from: 'Uzbekistan, Xorazm, Xonqa',
//     street: 'Qutlug\' qadam',
//     year: 2008,
//     address: {
//         email: 'boburbek123@gmail.com',
//         parol: 'Boburbek123'
//     }
// }

// for in - object uchun

// for (const key in user) {
//     console.log(user[key]);
//     for (const key2 in user[key]) {
//         console.log(user[key][key2]);
//     }   
// }


// const user = {
//     address: {
//         village: 'Durgadik qishlogi',
//         street: 'Qutlug qadam'
//     },
//     google: {
//         parol: 'Boburbek1234',
//         login: 'Boburbek0990'
//     }
// }

// for (const key in user) {
//     // console.log(user[key]);
//     for (const key2 in user[key]) {
//         console.log(user[key][key2]);
//     }
// }


// const user = {
//     name: 'Xursandbek',
//     age: 16,
//     job: 'Frontend developer',
//     hi(number) {
//         console.log(`Name is: ${this.name}`);
//         console.log(`Age is: ${this.age}`);
//         console.log(`Job is: ${this.job}`);
//         console.log(`Phone is: ${number}`);  
//     }
// } 

// console.log(user.hi());

// const isUser = {
//     name: 'Mardonbek',
//     age: 17,
//     job: 'React Js developer'
// }

// bind, apply, call

// console.log(user.hi.bind(isUser, '91 874 23 24')())
// console.log(user.hi.apply(isUser, ['91 874 23 24']));
// console.log(user.hi.call(isUser, '91 874 23 24'));


// ============================= desctruptizatsion ==========================\\

// const user = {
//     name: 'Akmalbek',
//     age: 17,
//     street: 'Chorbog\' ko\'chasi',
//     village: 'Katta kuch mahallasi'
// }

// function sayHello(data) {
//     const {name, age, street, village} = data;

//     let x = new Date()

//     const userName = `Ismingiz: ${name}`
//     const userAge = `Yilingiz: ${x.getFullYear() - age}`
//     const userStreet = `Ko'chasi: ${street}`
//     const userVillage = `Mahallasi: ${village}`
//     const userInfo = `${userName}\n${userAge}\n${userStreet}\n${userVillage}`

//     return userInfo
// }
// console.log(sayHello(user))

// getDate() - sanani qaytaradi
// getDay() - hafta kunini qaytaradi 0 - yakshanba
// getMonth() - oyni qaytaradi 0 - yanvar
// getFullYear() - yilni qaytaradi
// getHours() - soatni qaytaradi

// let x = new Date();
// console.log(x.getHours());


// ============================ Array (massiv) ============================\\

// const person = {name: 'Mardonbek'}
// console.log(typeof person);
// const arr = ['Mardonbek']
// console.log(arr);


// const users = ['Boburbek', 'Xursandbek',  'Bekzodbek', 'Mardonbek', 'Akmalbek', 'Sardorbek',]
// console.log(users);
// for (const key in users) {
//     if(users[key] == 'Bekzodbek') {
//         users.splice(key, 1)
//     }
// }
// console.log(users);
// console.log(users);
// users.splice(2)
// console.log(users);

// push() - array oxiridan 1 ta element qo'shib beradi
// pop() - array oxiridan 1 ta element olib tashlaydi
// unshift() - array boshidan 1 ta element qo'shib beradi
// shift() - array boshidan 1 ta element olib tashlaydi
// splice() - arrayni xoxlagan joyidan o'chirib beradi

// for(let i = 0; i < users.length; i++) {
//     console.log(users[i]);
// }
// console.log(users.length)
// console.log(users[0], users[1], users[2]);

// ForEach
// const newMovies = []
// movies.forEach((movie) => {
//     if(movie.year > 2010) {
//         newMovies.push(movie)
//     }
// })
// console.log(newMovies);



// Filter
// const newMovies = movies.filter((movie) => {
//     return movie.name.includes('3D')
// })
// console.log(newMovies);

// Map
// const numbers = [2,4,6,8];
// const newNumbers = numbers.map((number) => {
//     return number ** 2
// })
// console.log(newNumbers);

// const newMovies = movies.map((movie) => {
//     return {...movie, rating: movie.rating + 2}
// })
// console.log(newMovies);

// Sort

// const ism = ['Boburbek', 'Xursandbek', 'Sardorbek', 'Mardonbek', 'Akmalbek']
// console.log(ism.sort());

// const son = [2, 4, 11, 16, 21, 7, 9];
// const newSort = son.sort((a, b) => {
//     return a - b
// })
// console.log(newSort);

// const newMovies = movies.sort((a, b) => {
//     return a.rating - b.rating
// })
// console.log(newMovies);

// some

// const newMovies = movies.some((movie) => {
//     console.log(movie);
//     return movie.year > 2010
// })
// console.log(newMovies);

// every

// const newMovies = movies.every((movie) => {
//     return movie.year > 1995
// })
// console.log(newMovies);

// const movies = [
//     {name: 'Avatar 3D', year: 2008, rating: 9, from: 'America'},
//     {name: 'Titanik 4D', year: 1997, rating: 7, from: 'New York'},
//     {name: 'Forsaj 9 3D', year: 2020, rating: 4, from: 'Mexico'},
//     {name: 'Avengers', year: 2012, rating: 6, from: 'Parij'},
//     {name: 'Shazam', year: 2000, rating: 5, from: 'Chexiya'},
// ]

// find & findIndex

// const newMovies = movies.findIndex((movie) => {
//     return movie.name == 'Avengers';
// }) 
// console.log(newMovies);

// ================================================== DOM (Document Objec Model)

// console.log(document);

// let btn = document.getElementsByTagName('button');
// let btn = document.getElementsByClassName('btn');
// let btn = document.getElementById('btn');
// console.log(btn);


// let btns = document.querySelectorAll('.btn')
// console.log(btn);

// h1.innerHTML = '<i>Salom</i>';

// let h1 = document.querySelector('h1');
// let btn = document.querySelector('#btn');

// btn.addEventListener('click', () => {
//     h1.textContent = 'Salom';
// })

// let item = document.querySelector('.item');
// let body = document.querySelector('body');

// item.addEventListener('click', function() {
//     // console.log('ishladi');

//     if(item.style.background == 'green') {
//         item.style.background = 'white';
//     } else {
//         item.style.background = 'green';
//     }
// })

// item.addEventListener('mousemove', function() {
//     body.style.background = 'yellow';
//     body.style.transition = '500ms'
// })

// item.addEventListener('mouseout', function() {
//     body.style.background = 'white'
// })

// let h1 = document.querySelector('h1');
// let oq = document.querySelector('.oq');
// let qora = document.querySelector('.qora');
// let body = document.querySelector('body')

// oq.addEventListener('click', function() {
//     h1.style.color = 'black';
//     body.style.background = 'white';
// })

// qora.addEventListener('click', function() {
//     h1.style.color = 'white';
//     body.style.background = 'black';
// })

// getAttribute - attribut qiymatini qaytaradi
// setAttribute - attribut qiymatini o'zgartirib beradi va attribut qo'shib beradi


// let p = document.querySelector('p');
// let a = document.querySelector('a');

// console.log(p.getAttribute('class'));
// console.log(a.getAttribute('href'));
// p.setAttribute('class', 'error');
// a.setAttribute('href', 'https://yandex.uz/');
// a.textContent = 'Yandex';

// let h1 = document.querySelector('h1');

// h1.style.color = 'green';
// h1.style.fontSize = '50px';

// btn.addEventListener('click', function() {

//     if(h1.textContent == 'Salom') {
//         h1.textContent = 'Hello world'
//         h1.style.color = 'black'
//     } else {
//         h1.textContent = 'Salom'
//         h1.style.color = 'green'
//     } 
// })

// let btn = document.querySelector('button');
// btn.addEventListener('click', function() {
//     if(btn.textContent == 'knopka') {
//         btn.textContent = 'send'
//     } else {
//         btn.textContent = 'knopka'
//     }
// })

// console.log(items);

// for(let i = 0; i < items.length; i++) {
//     // console.log(items[i].getAttribute('data-bg'));

//     let item = items[i]

//     let bg = items[i].getAttribute('data-bg');

//     item.style.background = bg
// }

// items.forEach((item) => {
//     // console.log(item);
//     let bg = item.getAttribute('data-bg');
//     item.style.background = bg;
// })

// hasAttribute - attribut bor yo'qligini tekshirib beradi
// removeAttribute - attribut o'chirib beradi

// let item = document.querySelector('.item');

// if(item.hasAttribute('data-bg')) {
//     // console.log('Attribut bor');
//     item.removeAttribute('data-bg')
//     item.setAttribute('id', 'error')
//     console.log(item);
// } 

// let btn = document.querySelector('button');
// let inp = document.querySelector('input');

// btn.addEventListener('click', function() {
//     // console.log(inp.type);
//     if(inp.type == 'password') {
//         inp.type = 'text'
//         btn.textContent = 'Show password'
//     } else {
//         inp.type = 'password'
//         btn.textContent = 'Hide password'
//     }
// })

// btn.addEventListener('click', function() {
//     let x = Math.trunc(Math.random() * 101)
//     // console.log(inp.value);
//     // console.log(Math.random());
//     inp.value = x;
// }) 

// let signForm = document.querySelector('#signForm');
// let message = document.querySelector('.message')
// const regEX = /^[a-zA-Z0-9]{6,12}$/

// signForm.addEventListener('submit', function(e) {
//     e.preventDefault();
//     let inputVal = signForm.username.value  
    
//     if(regEX.test(inputVal)) {
//         message.textContent = 'Malumot togri kiritildi';
//         signForm.username.value = '';
//         message.style.color = 'green';
//         setTimeout(() => {
//             message.textContent = '';
//         }, 2000)
//     } else {
//         message.textContent = 'Malumot notogri kiritildi. Siz 6 tadan kam yoki 12 tadan kop malumot kiritdingiz';
//         message.style.color = 'red';
//         setTimeout(() => {
//             message.textContent = '';
//         }, 2000)
//     }
// });


// signForm.username.addEventListener('keyup', function(e) {
//     // console.log(e.target.value);
//     if(regEX.test(e.target.value)) {
//       signForm.username.setAttribute('class', 'succsess')  
//     } else {
//         signForm.username.setAttribute('class', 'error')
//     }
// })


// function constructor - object qaytaradi

// function user() {
// }
// user()

// const user = {
//     name: 'fasf',
//     age: 12,
//     hi() {
//     }
// }
// function User(firstName, lastName, age) {
//     this.firstName = firstName
//     this.lastName = lastName
//     this.age = age

//     this.hello = function() {
//         console.log(`My name is: ${this.firstName}`);
//         console.log(`My surname is: ${this.lastName}`);
//         console.log(`I'm ${this.age} years old`);        
//     }
// }
// const firstUser = new User('Xursandbek', 'Jumayozov', 17);
// const secondUser = new User('Boburbek', 'Yoldashev', 18);

// firstUser.hello()
// secondUser.hello()

// Context this

// 1. oddiy functionda this kalit sozi - window global objectiga teng boladi
// 2. object ichidagi methodda this kalit sozi - shu objectga teng boladi
// 3. object ichidagi methodda decloration function ichida this kalit sozi - window global objectiga teng
// 4. object ichidagi methodda arrow function ichida this kalit sozi - objectni oziga teng boladi
// 5. hodisalarda this kalit sozi shu hodisaning oziga teng boladi


// function user() {
//     console.log(this);
// }
// user()

// const user = {
//     name: 'Xursandbek',
//     age: 17,
//     hello() {
//         hi = () => {
//             console.log(this);
//         }
//         hi();
//         console.log(this);
//     }
// }
// user.hello();

// function user(a) {
//     console.log(this);
//     console.log(a);
// }

// const person = {
//     name: 'Xursandbek',
//     age: 17
// }

// user.call(person, 'fsafs');
// user.apply(person, ['fsfsfa']);

// apply
// call

// let btn = document.querySelector('button');

// btn.addEventListener('click', function() {
//     console.log(this);
// });

// function User(firstName, lastName) {
//     this.firstName = firstName
//     this.lastName = lastName

//     this.hello = function() {
//         console.log(this);
//     }
// }

// const firstUser = new User('Xursandbek', 'Jumayozov');
// firstUser.hello();


// class consturctor

// class Parser {
//     constructor(firstName, lastName, age, from) {
//         this.firstName = firstName
//         this.lastName = lastName
//         this.age = age
//         this.from = from
//     }

//     hello() {
//         console.log(`My name is: ${this.firstName}`);
//         console.log(`My surname is: ${this.lastName}`);
//         console.log(`I'm ${this.age} years old`);
//         console.log(`I'm from ${this.from}`);
//     }
// }

// const firstParser = new Parser('Xursandbek', 'Jumayozov', 17, 'Uzbekistan');

// firstParser.hello();

// function user(a, b, ...rest) {
//     console.log(a);
//     console.log(b);
//     console.log(rest);    
// }
// user(10, 20, 1,2,3,4,5,6,7,8,9);


// const timeOut = setTimeout(() => {
//     console.log('hello');
// }, 1000);

// const interval =  setInterval(() => {
//     console.log('cheksiz');
// }, 1000);

// clearInterval(interval);
// clearInterval(timeOut);

// let content = document.querySelector('.content');
// console.log(content.classList.add('item'));
// content.classList.remove('box');
// console.log(content.classList.contains('box'));
// console.log(content.classList.toggle('info'));
// content.classList.toggle('item');

