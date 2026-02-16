console.log("Methods of string in JS")

let myname="wali";
console.log(myname);
console.log(myname.length);

// make all the characters uppercase using function
console.log(myname.toUpperCase());

// make all the characters lowercase using function
console.log(myname.toLowerCase());

//using slice to collect a specific range of characters from the string
console.log(myname.slice(1,3));
//when we not pass the second arrgument then after the first point print the whole string
console.log(myname.slice(1));

//want to replace a string specific characters with specific characters 
console.log(myname.replace("wa","al"));

//when you want to merge two strings and make one string 
let test="king";
console.log(test.concat(" is a brother of ",myname," okay "));

//two remove space from string
let test2="    wowowo   ";
console.log(test2);
console.log(test2.trim());

//also possible
fr ="wal"+"khan";

console.log(fr);


