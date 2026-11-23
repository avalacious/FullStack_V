/*var a= 5;
console.log(a);
 if we write console before defining a it will print not defined error because a is not defined yet. */


/*for(var i=0; i<5; i++){

}
console.log(i);
 technically i should not be accessed as it is out of the for loop but it will be bcz var is a global variable and it is not block scoped. */

/*const a = 5;
console.log(a);
temporal dead zone is the time between the start of the block and the variable declaration. if we try to access a variable before its declaration it will give reference error. 
let b=6;
 if we try to access both b and a we will not be able to access them it will give reference error as .... */


/* Data types- primitive and non primitive data types. Primitive data types are immutable and non primitive data types are mutable. 
Primitive Data types- number, string, boolem etc */

let a=5;
console.log(a, typeof a);
a= "Hello";
console.log(a, typeof a);
a= true;
console.log(a, typeof a);
a= null;
console.log(a, typeof a);
a= undefined;
console.log(a, typeof a);


let b = null;
if(b==null){
    console.log(true);
}

let c=5;
if(c=='5'){
    console.log(true);
}

/* Secondary data types- object, array, function etc. Non primitive data types are mutable. */
var myObj= {
    name: "Avani",
    show: showName
};
myObj.show();
function showName(){
    console.log(myObj.name);
}

const arr= [1,2,3,4,5];
arr.push(6);
console.log(arr);
arr.pop();
console.log(arr);

/* the reference would change thats the reason we can push and pop in the array but we cannot reassign the array to a new value. */
let arr1=[1, "GLA", 2.5, null, undefined, true, false];
console.log(arr1);

arr1.unshift(45);
arr1.shift(43);
console.log(arr1);
/* we can use unshift and push to make it behave like a queue. unshift will add the element at the start of the array and shift will remove the first element of the array. */
arr1.splice(1,3);
console.log(arr1);
/* splice will remove the elements from the array starting from the index mentioned in the first parameter and the number of elements to be removed is mentioned in the second parameter. */
arr1.entries();

// WAP to check if a number is armstrong or not //
function isArmstrong(num) {
    let originalNum = num;
    let sum = 0;
    while (num > 0) {
        let digit = num % 10;
        sum += Math.pow(digit, 3);
        num = Math.floor(num / 10);
    }
    return sum === originalNum;
}
console.log(isArmstrong(153)); 
console.log(isArmstrong(123));


function checkAndShow(){
    let val= document.getElementById("num").value;
    let para=document.createElement("p");
    if(isArmstrong(val)){
       // document.getElementById("result").innerHTML= "The number is an Armstrong number.";//
       para.textContent= "The number is an Armstrong number.";
    } else {
      //  document.getElementById("result").innerHTML= "The number is not an Armstrong number.";//
      para.textContent= "The number is not an Armstrong number.";
    }
    document.getElementsByTagName("body")[0].appendChild(para);
}

/*SetInterval is a function that will run the code inside it after every specified time interval. The first parameter is the function to be executed and the second parameter is the time interval in milliseconds. In this case, the code inside the setInterval function will run after every 1000 milliseconds or 1 second. The counter variable is incremented by 1 after every second and the value of counter is printed in the console. */
var counter=0
setInterval(()=>{
    counter +=1;
    console.log(counter+ " seconds have passed");
}
, 1000);

// Template liTERALS//
 
 
let op=- "Good";
let avani= 'GLA University is ${op} University';
console.log(avani);

let mycode= "<h3>Heading</h3><p>Description</p>";
document.getElementById("mycode").innerHTML=mycode;

let img="https://picsum.photos/200";
let title="Random Image";
let desc="Description";

let mycodes='<img src="${img}" alt="${title}"><h3>${title}</h3><p>${desc}</p>';
document.getElementById("mycode").innerHTML=mycodes;

function outer() {
    let ash=5;
    function inner(){
        console.log(ash);
    }
    inner();
}
outer();
function manageCounter() {
    let count=0;
function increament() {
    count++;
    console.log(count);
}
function decreament() {
    count--;
    console.log(count);
}   
return {increament, decreament};
}
let counterObj= manageCounter();
counterObj.increament();
counterObj.increament();
counterObj.decreament();