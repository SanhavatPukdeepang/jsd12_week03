function greet() {
    //write function logic here
    return "Hello World"
    
}
greet(); //calling this functions returns "Hello world"
console.log(greet());


function hello() {
    const message = "Hello world";
    return message;
}
console.log(hello());

// แบบที่ 1: ไม่ใช้ parameter
function me() {
    const name = "Sanhavat";
    const role = "Coder";
    return `Hello, my name ${name}, I work as ${role}`;
}
console.log(me());

// แบบที่ 2: ใช้ parameter
function me(name, role) {
    return `Hello, my name ${name}, I work as ${role}`;
}
console.log(me("Sanhavat", "Coder"));





// function keyword
// function name
// bracket () syntax
// bracket {} syntax