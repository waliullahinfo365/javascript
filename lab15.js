console.log("Loop in js");

let num=[1,2,3,4,5];

for (let i = 0; i < num.length; i++) {

    console.log(num[i]);
}

console.log("this is the result of for each loop");
//For Each loop, It is used for to make the square of each element of the array
num.forEach((element) => {
    console.log(element*element);
})

//Array.from  used to create an array of any object
//It is used in covert html collection into array
let arr="wali";
let array=Array.from(arr);
console.log(array)

//For in Loop 
for (let item of num){
    console.log(item);//it will directly print the vlaues of the num array
}

//For in Loop

for(let item1 in num){
    console.log(item1);//it will print the indexes of the num array
    console.log(num[item1]);
}
