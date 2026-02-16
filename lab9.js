const prompt = require('prompt-sync')();

console.log("its about while and do-while loop")
let n=prompt("Enter the number? ")
n=Number.parseInt(n);
let i=10;
// while( i<n){
//    console.log(i)
//    i++;
// }


console.log("Do-While loop");
do {
    console.log(i);
    console.log("It must be excuted one time must");
    i++;
} while (i<n);
