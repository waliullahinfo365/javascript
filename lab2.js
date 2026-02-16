console.log("javascript tutorial var,let and const")
var a="harry"
let b=9;
var c=null
var d=undefined
console.log(a)
console.log(b)
console.log(c)
// var is global scope 
// but let is block scope 
{
    let b="this" 
    console.log(b)
}
console.log(b)
// for example that how the var is introduced bugs in our program
var g=4
var g=34
console.log(g);//that way var introduced a bug in our program
//use let in programs always
let f=5;
// let f=4;  let cannot be redeclared like var it will through an error 
f=9;
console.log(f)
//Constant cannot be updated nor be redeclared
const author="wali"
// const author="test"
// author="khan"
console.log(author);
//let and const cannot be defined as undefined like var 
//const must be  intilized during declaration
// const khan
// khan =56;
// cannot use var only use let and const
