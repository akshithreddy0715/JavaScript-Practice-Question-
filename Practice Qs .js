 
//  1 . Two variables 

let name = "Ravi";
let age = 20;
console.log(`My name is ${name} and I am ${age} years old.`);

// 2 .add two numbers 

let a = 10, b = 5;
console.log(a + b);

// 3. Even or Odd 

let number = 7;
if (number % 2 === 0) {
console.log("Even");
} else {
console.log("Odd");
}


// 4. largest of two numbers 

let d = 12, e = 8;
console.log(d > e ? d : e);


// 5 . if else statement  eligible or not 
let age1 = 19;
if (age1 >= 18) console.log("Eligible to vote");
else console.log("Not eligible");
 

// 6.  for loop numbers  1 to 10 

for (let i = 1; i <= 10; i++) {
console.log(i);
}


// 7 .multiplication table 

let number1 = 5;
for (let i = 1; i <= 10; i++) {
console.log(`${number1} x ${i} = ${number1 * i}`);
}


 // 8 . array of fruits 

 let fruits = ["Apple", "Mango", "Banana", "Grapes", "Orange"];
for (let i = 0; i < fruits.length; i++) {
console.log(fruits[i]);
}

// 9.square of the number

function square(number) {
return number * number;
}
console.log(square(4)); 


// 10 . create an object 

let student = { name: "Anu", age: 20, course: "JavaScript" };
console.log(student.name);


// 11 . converting string to uppercase

let word = "javascript";
console.log(word.toUpperCase());


// 12 . number of characters 

let message = "Hello World";
console.log(message.length); 


// 13 . using of push method 

let numbers = [1, 2, 3];
numbers.push(4);
console.log(numbers);


// 14 . checking number is positive , negative or 0 

let number2 = -3;
if (number2 > 0) console.log("Positive");
else if (number2 < 0) console.log("Negative");
else console.log("Zero");



// 15 . while loop 

let i = 5;
while (i >= 1) {
console.log(i);
i--;
}


// 16 .  using function and calling function 

function add(a, b) { return a + b; }
console.log(add(4, 6)); 
console.log(add(10, 5)); 


 //  17 . largest number

 function largest(numbers) {
return Math.max(...numbers);
}
console.log(largest([4, 9, 2, 7])); 


// 18 . map method

let numbers3 = [2, 3, 4, 5];
let squares = numbers3.map(n => n * n);
console.log(squares); 


// 19 . filter method 


let numbers4 = [1, 2, 3, 4, 5, 6, 7, 8];
let evens = numbers4.filter(n => n % 2 === 0);
console.log(evens); 


// 20 . find method 

let numbers5 = [4, 8, 12, 15, 20];
console.log(numbers5.find(n => n > 10)); 

// 21 . reduce method 

let numbers6 = [10, 20, 30, 40];
let total = numbers6.reduce((sum, n) => sum + n, 0);
console.log(total);


// 22 . destructuring

let employee = { name1: "Ravi", role: "Developer", salary: 30000 };
let { name1, role, salary } = employee;
console.log(name1, role, salary);


// 23 . array destructuring

let colors = ["red", "blue", "green"];
let [first, second] = colors;
console.log(first, second);

 // 24 . spread operator


 let first1 = [1, 2, 3];
let second1 = [4, 5, 6];
let combined = [...first1, ...second1];
console.log(combined);


// 25. rest parameters

function addAll(...values) {
return values.reduce((sum, n) => sum + n, 0);
}
console.log(addAll(2, 3, 4)); 


// 26. template literals

let name2 = "Anu";
let subject = "JavaScript";
console.log(`Welcome, ${name2}. You are learning ${subject}.`);


// 27. constructor

class Person {
constructor(name) { this.name = name; }
greet() { console.log(`Hello, I am ${this.name}`); }
}
let person1 = new Person("Ravi");
person1.greet();


// 28.  arrow function


let triple = number => number * 3;
console.log(triple(4)); 


// 29. for of 


let cities = ["Hyderabad", "Chennai", "Mumbai"];
for (let city of cities) {
console.log(city);
}

// 30 . default parameter

function showCountry(country = "India") {
console.log(country);
}
showCountry(); 
showCountry("Japan");


// 31 .  removes duplicate

function unique(values) {
return [...new Set(values)];
}
console.log(unique([1, 2, 2, 3, 3, 4]));


// 32 . counting

function countChars(word) {
let counts = {};
for (let char of word) {
counts[char] = (counts[char] || 0) + 1;
}
return counts;
}
console.log(countChars("apple"));


 // 33 . checking plaindrome or not 

 function isPalindrome(word) {
let clean = word.toLowerCase();
return clean === clean.split("").reverse().join("");
}
console.log(isPalindrome("Madam")); 

// 34 .  using filter method


let students = [
{ name: "Asha", marks: 75 },
{ name: "Raj", marks: 42 },
{ name: "Mina", marks: 60 }
];
let passed = students.filter(s => s.marks >= 50);
console.log(passed);


// 35 .  ascending order of numbers  not changing the original array 

function sortNumbers(numbers) {
return [...numbers].sort((a, b) => a - b);
}
console.log(sortNumbers([8, 2, 5, 1])); 


// 36 .bank account class

class BankAccount {
constructor(balance = 0) { this.balance = balance; }
deposit(amount) { this.balance += amount; }
withdraw(amount) {
if (amount <= this.balance) this.balance -= amount;
else console.log("Insufficient balance");
}
}
let account = new BankAccount(500);
account.deposit(100); account.withdraw(200);
console.log(account.balance);


// 37 .   async and await  and fetch  

async function getUser() {
try {
let response = await fetch("https://jsonplaceholder.typicode.com/users/1");
if (!response.ok) throw new Error("Request failed");
let user = await response.json();
console.log(user.name);
} catch (error) {
console.error(error.message);
}
}
getUser();


// 38 . function 

function applyToItems(items, callback) {
return items.map(callback);
}
let result = applyToItems([1, 2, 3], n => n * 2);
console.log(result); 

// 39 . using filter and map keyword 

let products = [
{ name: "Pen", price: 20 },
{ name: "Bag", price: 1200 },
{ name: "Book", price: 100 }
];
let names = products
.filter(p => p.price < 1000)
.map(p => p.name);
console.log(names);


//40.  function

function groupByFirstLetter(words) {
return words.reduce((groups, word) => {
let key = word[0];
if (!groups[key]) groups[key] = [];
groups[key].push(word);
return groups;
}, {});
}
console.log(groupByFirstLetter(["apple", "ant", "ball"]));
