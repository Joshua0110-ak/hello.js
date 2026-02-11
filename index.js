// Variables (let: for values that change)
let name = "Micheal"

// Functions
function greet(name){
    return "Hello, " + name + "!";
}

console.log(greet(name));

// Object
const user = {
    name: "Alice",
    age: 25,
    place: "4B, Edun Okin Avenue"
}

// Functions: Reusable Codes
function greetUser(user){
    return "Hello " + user.name + "!, You are " + user.age + " years old " + "and You live in " + user.place + ".";
}

console.log(greetUser(user));

// Arrow Functions
const add = (a,b) => a + b;
console.log(add(5, 20));

const greetUser2 = (name) => "Hello, " + name + "!";
console.log(greetUser2("Micheal"));




const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

let items2 = [
    { name: "Item 1", price: 10, quantity: 2 }
];

console.log(calculateTotal(items2));

// Real BackEnd Example
function calculateTotal2(items) {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

let items = [
    { name: "Item 1", price: 30, quantity: 2 }
];

console.log("$" + calculateTotal2(items));

const isValidEmail= (email) => {
    return email.includes("@") && email.includes(".");
};

console.log(isValidEmail("makinyemi501@gmail.com"));

// Arrays Working with Lists
const numbers = [1, 2, 3, 4, 5, 6];
const doubled = numbers.map(num => num * 2);
const tripled = numbers.map(num => num * 3);
const even = numbers.filter(num => num % 2 === 0);
const found = numbers.filter(num => num > 3 && num < 5);
const sum = numbers.reduce((total, num) => total + num, 0);
console.log(doubled);
console.log(tripled);
console.log(even);
console.log(found);
console.log(sum);

// Real BackEnd Example
const users = {
    1: {name: "Alice", age: 17, role:"user"},
    2: {name: "Bob", age: 25, role:"admin"},
    3: {name: "Charlie", age: 30, role:"supervisor"}
}

const adults = Object.values(users).filter(user => user.age >= 18);

const adminNames = Object.values(users)
    .filter(user => user.role === "user")
    .map(user => user.name)
    .join(", ");

console.log(adminNames);

const user1 = Object.values(users)
  .find(u => u.name === "Bob");

console.log(user1);
