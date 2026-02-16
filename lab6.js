const prompt = require('prompt-sync')();

let a = prompt("Whats your age? ");
// a=Number.parseInt(a);
console.log(typeof a);
if(a<0){
    console.log("This is not a valid age");
}
else if(a<18 && a>=0){
    console.log("You are kid and you even not think to drive");
}
else if(a==18){
    console.log("You age is 18 and you can think for driving");
}
else{
    console.log("You can drive");
}