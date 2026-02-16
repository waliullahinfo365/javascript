// console.log("Sooooo its about Map, Filter and Reduce in JS");
// console.log("High order Array methods");
// //We you want new array we use Map function
// //If we want to do opeartion on the elements of the array then we use for.each function


// let arr=[2,4,6,7];
// //the difference between for.each and map is that map will make a new array using some operation
// //and for each is function which is runs for each element of the array again again and apply  *,/ ,operations etcs 
// let array1=arr.map((value,index,array)=>{

//     console.log(value,index,array);
//     return value+1;

// })
// console.log("this will return by map funtion(new array)  ",array1);


//Now Array filter method
let arr2=[2,4,8,20,30,33];

let arr3=arr2.filter((a)=>{
    return a<10;
})
console.log(arr3);

//Now Array Reduce method 
//It will retuen a single value

let ar=[1,2,4,5];

const test=((value1,value2)=>{
    return value1+value2;
})

let newarry=ar.reduce(test);
console.log(newarry);
//It is also possible 
