// Coding Challenge # 4

let bill = 275;
let tip;

if (bill >= 50 && bill <= 300) {
    tip = bill * 0.15;  
}
else{
    tip = bill * 0.2;
}
let total = bill + tip;
console.log(`The Bill is ${bill} the Tip is ${tip} and the total value is ${total}`);
