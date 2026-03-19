// arrow function was introduced in ES6

// anonymous arrow functions
() => {};
const name = "Sanhavat";
const role = "coder";
// arrow function
const greetUser = (name,role) => {
    
    return `Hello, my name is ${name}, I work as ${role} `;
};
greetUser("Sanhavat");
console.log(greetUser(name, role));