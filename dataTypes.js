// 1. Number (primitive)
const number = 1;
console.log(number);

const pi = 3.14; // Floating point number

// Floating-point math not always precise
const result = 0.1 + 0.2; // 0.30000000000000004

// Arithmetic
console.log(number - 10);
console.log(number + 10);
console.log(number / 10);
console.log(number * 10);

let num2 = 300;
console.log(num2);

num2 = 400;
console.log(num2);

// Creating a value from another data type
const numberFromString = Number('1');
console.log(numberFromString);

// Testing the type of a variable
console.log(typeof numberFromString);

// 2. String (primitive)
let name = 'Eddy';
console.log(name);

let nameWithDoubleQuotes = "Eddy's";
const nameWithBackticks = `First name:
${name}`;
console.log(nameWithBackticks);

// Creating a value from another data type
let name2 = String(123);
console.log(name2);

// NaN = Not a Number (an invalid number value)
const notANumber = NaN;
console.log(notANumber);
console.log(typeof notANumber);

// 3. Undefined (primitive)
const und = undefined;
console.log(und);

let noValueGiven;
console.log(noValueGiven); // also undefined

const object = { x: 'abc' };
console.log(object.xx); // also undefined

const array = [];
console.log(array[0]); // also undefined
// console.log(arr[0].id); // 💥 Program crashes!

function noReturnValue() {}
noReturnValue(); // Returns undefined

// 4. Null (primitive)
const n = null;
console.log(n);

// Communicating *intentional* creation of an "empty" value
const userWithHat = {
  id: 1,
  hat: 'Sombrero',
};
userWithHat.hat = null;
console.log(userWithHat.hat); // null
console.log(userWithHat.invalidProperty); // undefined

// 5. Boolean (primitive)
const bool = true; // or false
console.log(bool);

// Creating a value from another data type
const boolFromHat = Boolean(userWithHat.hat);
console.log(boolFromHat);

const boolFromNotOperator = !userWithHat.hat;
console.log(boolFromNotOperator); // true

const boolFromDoubleNotOperator = !!userWithHat.hat;
console.log(boolFromDoubleNotOperator); // false

// Conditions also evaluate to booleans
const age = 18;
const isBigger = age > 25; // boolean
console.log(isBigger);

// 6. Symbol (primitive)
const sym = Symbol('abc');
console.log(sym);

// 7. BigInt (primitive)
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER + 1);
console.log(Number.MAX_SAFE_INTEGER + 2);
const bigInt = 9007199254740991n + 2n;
console.log(bigInt);

// 10. Object (non-primitive)
let obj = { name: 'Edson' };

const objOnMultipleLines = {
  // key-value pair aka property
  id: 123,
  firstName: 'Edson',
  address: {
    streetName: 'abc',
  },
};

console.log(obj);
// Access properties in objects using dot notation
console.log(obj.name);
console.log(objOnMultipleLines.address.streetName);
// Access properties in objects using square bracket notation
console.log(obj['name']);
console.log(objOnMultipleLines['address']['streetName']);

// Dynamic property access using square bracket notation
let prop = 'name';
console.log(obj[prop]);
prop = 'id';
console.log(objOnMultipleLines[prop]);

// Reassignment of object property
objOnMultipleLines.firstName = 'Vassili';
console.log(objOnMultipleLines);

// 11. Array (non-primitive)
let arr = ['x', 'Edson', 2];

const users = [
  {
    id: 1,
    name: 'a',
  },
  {
    id: 2,
    name: 'b',
  },
  {
    id: 3,
    name: 'c',
  },
];

console.log(users);
// Accessing array element by bracket notation
console.log(users[1]);
console.log(users[1].name);

users.push({ id: 4, name: 'd' }); // Add to end of array
console.log(users);

// Find single item
console.log(users.find((user) => user.name === 'c'));
// Filter to a subset of the array
console.log(users.filter((user) => user.id > 2));
// Map: Return new array, changing each element of the array
const newUsers = users.map((user) => {
  user.name = user.name + ' zz';
  return user;
});
console.log(newUsers);

const numbers = [1, 2, 3];
console.log(typeof numbers); // 'object'
console.log(Array.isArray(numbers)); // true

// 12. Functions (non-primitive)
function sum(numberA, numberB) {
  const result = numberA + numberB;
  return result;
}

// Calling the function - name and then parentheses with arguments
const result1 = sum(20, 300);
console.log(result1); // 320

const result2 = sum(9, 88);
console.log(result2); // 97

// All 3 functions below do the same thing

// Function declaration with function keyword
function sumFn(numberA, numberB) {
  return numberA + numberB;
}

// Function expression with arrow function
const sumArrow = (numberA, numberB) => {
  return numberA + numberB;
};

// Function expression with arrow function, implicit return
const sumArrow2 = (numberA, numberB) => numberA + numberB;
