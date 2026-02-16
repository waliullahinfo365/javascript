
const prompt = require('prompt-sync')();
console.log("This is about for loop");
//  for(i=0; i<=4;i++){
//     console.log(i);
//  }
// let sum=0;
//  let n=prompt("Enter the number ")
//  n=Number.parseInt(n)
 
//  for(let i=0;i<n; i++){
//     sum += (i+1);
//     console.log(sum);
//  }
//  console.log("the sum is of ",n," is ",sum);

//This for in and for of both loop are used in arrays˜
console.log("This is for in loop")
let obj={
   kaleem:24,
   wali:23,
   adil:17,
   musa:18
}
for(let a in obj)
{
   console.log(a," = " ,obj[a] );
}


console.log("This is for of loop");
for(let b of "Wali"){
   console.log(b);
}