console.log("Methods in arrays");

let array=[1,2,3,4];
let tet=array.toString();//converting array inro string
console.log(tet);

// let c=array.join("_");
let c=array.join(" and ");
console.log(c ,typeof c);//join the array elements also covert ot into string 


console.log("Now POP and Push");
let a=array.pop();//Pop used to remove the last element and return that element
console.log(array,"the is the remove element",a);


let b=array.push(34);//Push is used to add element to the array and return the length of the new array 
console.log(array,"This will be the length of new array",b);


//Now shift
let d=array.shift();//Shift used to remove the first element and return that element
console.log(array,d);

//Unshift used to add the first element and return the length of the new array

let e=array.unshift();
console.log(e,array);
