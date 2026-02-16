const prompt = require('prompt-sync')();

        alert("You are using an unsafe browser");
        
let a=prompt("Enter a number here");
a=Number.parseInt(a)
alert("You are a of type "+ (typeof a));
let write=confirm("Do you want to write it on the page? ");
if(write){
    document.write(a);
}
else {
    document.write("please allow me to write ");
}