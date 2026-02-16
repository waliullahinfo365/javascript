console.log("More Methods in Arrays");

let array=[1,2,3,4];
delete array[0];//if we delete an item from the array it will not effect the length of the array
console.log(array);
console.log(array.length);

//concanate all the arrays in one new array
let arry1=[12,13,14,15];
let arry2=[132,113,114,115];
let arry3=[224,213,214,215];


console.log(arry1.concat(arry2,arry3));


//---->important

//Sort Mothod
let compare=(a,b)=>{
    return a-b;
}

let arr=[12,55,33,221,223,334,443];
arr.sort();//It will sort it  alphabatically like 1, 2,3 like look only to the first alphabhit 1,221,221,222
console.log(arr);

//for ascending and decending sort used an optional function called compare function

arr.sort(compare);
console.log(arr);


//Now reverse function which reverse the order of the array
let arr1=[3,6,4,7,4];
arr1.reverse();
console.log(arr1);


//Now splice function which is used for delete and insert new elements in the array

let arr2=[3,6,4,7,4];
let deleltedvalues=arr2.splice(2,2,12,13);//It wil return the deleted elements of the array
console.log("This is the slice fun result",arr2);
console.log(typeof deleltedvalues);


//Now slice function
let arr3=[3,6,4,7,4];

let sli=arr3.slice(1,3);//It will result into new array 
console.log("The result of a slice function",sli);