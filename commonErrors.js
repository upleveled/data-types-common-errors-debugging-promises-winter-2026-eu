// // A) ReferenceError: x is not defined

// // Possible reasons:
// // 1. Using the wrong variable name
// // 2. Not having access to the variable in scope
// // 3. Forgetting to import something
// console.log(x); // 💥 ReferenceError: x is not defined

// // B) TypeError: x is not a function
// const x = 1;
// // x(); // 💥 TypeError: x is not a function

// const user = {
//   id: 1,
// };
// user.getName(); // 💥 TypeError: user.getName is not a function

// // C) TypeError: Cannot read properties of undefined
// let user;

// console.log(user.id); // 💥 TypeError: Cannot read properties of undefined (reading 'id')

// user = {
//   id: 123,
//   name: 'Karl',
// };

// D) TypeError: Assignment to constant variable.
const user = {
  id: 123,
  name: 'Karl',
};

// Changing properties is fine
user.id = 234;
console.log(user);

// But reassigning the entire value is not
// 💥 TypeError: Assignment to constant variable.
user = {
  id: 234,
  name: 'Edson',
};
