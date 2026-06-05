// Start coding here
let add=(a,b) =>{
return a+b;
}

console.log(add(10,5)); 

let subtract=(a,b) =>{
    return a-b;
}
console.log(subtract(10,5));

let multiply=(a,b) => {
    return a*b;
}
console.log(multiply(5,10));

let divide=(a,b) => {
    return a/b;
}
console.log(divide(10,5));

let calculator={
    add:add,
    subtract:subtract,
    multiply:multiply,
    divide:divide
};

let addResult= calculator.add;
console.log(calculator.add(10,20));

let divideResult= calculator.divide;
console.log(calculator.divide(3000,10));