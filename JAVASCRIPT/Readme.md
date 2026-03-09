# Daily Assignment
📅 Date: 6 March 2026

---


## Q1. List down techniques with examples where hoisting does not work as expected in JS.
**Answer:**

1.Hoisting with let and const (Temporal Dead Zone).Problem:

let and const are hoisted but not initialized.
Accessing them before declaration causes ReferenceError.

Example

```
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError
let b = 20;

```
2.Function Expression and Arrow function Hoisting
Problem:

Only function declarations are fully hoisted, but function expressions and arrow functions are not.

```
Example
sayHello(); // Error

var sayHello = function() {
  console.log("Hello");
};

//Arrow function
greet(); // Error

const greet = () => {
  console.log("Hello");
};
```

3.Variable Shadowing:

Hoisting inside functions can override outer variables unexpectedly.

```
Example
var a = 10;

function test() {
  console.log(a); // undefined
  var a = 20;
}

test();
```
4.Function Declaration vs Variable Declaration:

Function declarations have higher priority than variables.

```
Example
console.log(test); 

var test = 10;

function test() {
  console.log("Hello");
}
Output
10

Why?
Hoisting order:
function test() {}
var test

Then execution assigns 10.
```
5.Hoisting inside Loops (var problem):
```
Example
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
//output 
3
3
3

//var is function-scoped and shared across all callbacks.
```
---

## CODES:

### Hoisting
```
var a = 4;
function greet() {
b = "hello";
console. log (b);
var b;
}
greet();
console. log (b) ;

//OUTPUT:
hello
refrence error
```
### Explanation

-Here inside the function greet() var b is hoisted so that its declaration moves to the top

//Inside function
```
-so internally what happens :
var b; //hoisted
b = "hello";//initialization
console. log (b);
```
//Outside function

console.log(b);

Here JavaScript tries to access b outside the function.

But b was declared with var inside the function scope, so it does not exist globally.

Result:It throws an error

ReferenceError: b is not defined


### Closures

```
function calculate (x) {
function multiply(y) {
return x * y;
}
return multiply;
}
const multiply3 = calculate (3);
const multiply4 = calculate(4);

console. log(multiply3); 
console. log(multiply3());

console. log(multiply3(6));
console.log(multiply4(2));


//OUTPUT
[Function: multiply]
NaN
18
8
```
### Explanation

-here first console.log only print the multiply3 without function calling so it simply prints the that multiply function

-in second console.log we call the multiply function but without any parameters but multiply(y) expects one argument so as we dont pass any parameters during calling so it treat as undefined and undefined*number=NaN so we got Nan

-in third and forth console.log we call multiply function with parameters so that it prints the result return by multiply function




```
function outest(){
var c = 12;
function outer(b){
function inner(){
console. log(a, b, c);
}
let a = 10; // let instead of var
return inner;
}
return outer;
}
let a =100;
var close = outest() ("Hi Closures");
close ()

//OUTPUT:
10 Hi Closures 12
```
### Explanation
-here outset() function has two more function outer() and inner()

-here outset() function has varible c defined inside it.outer() function takes one argument b which is passed at the time of calling. and inner() function prints a,b,c and also has its own a.

-in global scope we have let a=100 this comes into picture when inner function not have their own a then it goes to outer if outer don have a then it goest to outest and if outset also dont have a then find a in the global scope 

-so inner gets its own a , outer gets b passed  during calling and outest function has c.inner remember variable from its outer scope this is called closure.


```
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

//Output:
0
2
2
4
4
6

```
### Explanation

-here inner function remeber variable number from its outer scope this is what called closure

--at first call first console.log print 0 and 2 because after first number++ number is increament by one and in second console.log we print ++number so it increaments one more time so we got 0 2 like wise we call 3 times so got 0 2 2 4 4 6

---
