// Q1
const prompt = require('prompt-sync')();

// let age = prompt("Enter your age? ");
// if(age>10 && age<20){
//     console.log("You age is between 10 to 20 \n your age is ", age);
// }

//Q2

let ag =prompt("What is  your age? ");
ag=Number.parseInt(ag);
switch(ag){
    case 12:
        console.log("Your age is 12");
        break;
    case 14:
        console.log("Your age is 14");
        break;
    case 15:
        console.log("Your age is 15");
        break;
        default:
            console.log("Your age is not special");
}

//Q3
// let Num =prompt("What is  your age? ");
// Num=Number.parseInt(Num);
// if(Num%2==0 && Num%3==0){
//     console.log("Your num is divisble by 2 and 3");
// }
// else {
//     console.log("Your num is not divisble by 2 and 3");

// }

//Q4
// let age =prompt("Enter your age? ");
// age=Number.parseInt(age);
// if(age>18)? {"You can drive":"You cannot drive"}
