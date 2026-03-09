// var a=4;
// function greet()
// {
//     b="hello";
//     console.log(b);
//     var b;
// }
// greet();
// console.log(b);

//Output:
//hello
//ReferenceError: b is not defined


// Closures
// Write a factorial program of given range: 0 - 10 using closure.

function factorial()
{
    var fact=1;
    function cal(n)
    {
        for(var i=1;i<=n;i++ )
        {
            fact=fact*i; //here fact remember value from its outer scope that is closure
        }
        return fact;
    }
    return cal;
}

var fact=factorial();
console.log(fact(5));


// Spread Operator

// Converts a specified number to an array of digits.
// Input - 123
// Output- [1,2,3]

let num=123;
//way-1
let brr=[...num.toString()];
console.log(brr)
//way-2
var string=num.toString();
var arr=string.split("");
console.log(arr);


var alphabets = ["A", ..."BCD", "E"];
console.log(alphabets);
//OUTPUT:
//['A', 'B', 'C', 'D', 'E']

var newArray = [...[,,]];
console.log(newArray);
//OUTPUT:[undefined, undefined]



//  Object/Array Destructuring

// const arrValue = ['one', 'two', 'three', 'four'];
// const [ ...x, y] = arrValue;
// console.log(x); 
//this will give error because rest operator should be at last position in array destructuring

// nested destructuring assignment in arrays
const arrValue = ["one", ["two", "three"]];
const [x, [y, z]] = arrValue;
console.log(x);//one
console.log([y,z]); //['two', 'three']
console.log(z);//three


// assigning default value 5 and 7
let brrValue = [10];
let [p = 5,  q = 7] = brrValue;
console.log(p);//10
console.log(q);//7

const [a, b, ...[ length ]] = [1, 2, 3];
console.log(a, b, length); //Output: 1 2 3

// const [c, d, ...{ length }] = [1, 2, 3];
// console.log(c, d, length); //Output: 1 2 1




// Call, apply and bind

// Define a program with two objects person1 and person2. Person1, person2 both have firstname, lastname properties(use any name you want). 
// Add a function fullname in person1 with two arguments (prefix, suffix), which prints persons fullname using firstname lastname and adds prefix and suffix accordingly if present.
// Note: this fullname function is present in object person1 only. 

// 	Using call, apply, bind,  print the fullname of person2 with proper parameter passed.

const person1={
    firstName:"Ashish",
    lastName:"Pateliya",
    fullname:function(prefix, suffix)
    {
        console.log(prefix+" "+this.firstName+" "+this.lastName+" "+suffix);
    }
}

const person2={
    firstName:"Dhruvil",
    lastName:"Devani"
}

person1.fullname("Mr."," "); //Output: Mr. Ashish Pateliya 

//Using call
person1.fullname.call(person2,"Mr."," "); //Output: Mr. Dhruvil Devani 

//Using apply
person1.fullname.apply(person2,["Mr."," "]); //Output: Mr. Dhruvil Devani 

//Using bind
const ans=person1.fullname.bind(person2);
ans("Mr."," "); //Output: Mr. Dhruvil Devani

// Prototype
// Define a program that creates a custom method for the Array or Object prototype, then calls that method on its instance.

Array.prototype.Sum=function()
{
    let sum=0;
    for(let i=0;i<this.length;i++)
    {
        sum+=this[i];
    }
    return sum;
}
const sumArray=[1,2,3,4,5,6,7,8,9,10];
console.log(sumArray.Sum()); //Output: 55

function setCount() {
let number = 0;
return function () {
console. log(number++);
console. log(++number);
};
}

const counter = setCount() ;
counter ();
counter();
counter ()