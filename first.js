// Write a javascript program to print numbers from 1 to 10 using for loop.
let i;
for(i=1 ; i<=10 ; i++){
    console.log(i);
}

// Write a program to calculate the sum of numbers from 1 to 10 using for loop.
let sum = 0;
for(let j=1 ; j<=10 ; j++){
    sum = sum + j ;
}
console.log(sum);

// Write a program to print numbers from 10 to 1 using while loop.
let a=10;
while(a>=1){
    console.log(a);
    a--;
}

// Write a program to print all even numbers b/w 1 and 20 using while loop.
let b=2;
while(b<=20){
    console.log(b);
    b=b+2;
}

// Write a program to print the multiplication table of 5 using do..while loop.
let c=1;
do{
    console.log(5 + " X " + c + " = " + (5*c));
    c++;
}
while(c<=10);

// Write a program to calculate the sum of digits of a numbers using do..while loop. use the given number.
let num = Number(prompt("Enter a positive integer:"));

let total = 0;
let originalNum = num; 

num = Math.abs(num);  // negative no. ko positive mai badal dega or positive no. ko wase hi rakhega.

do {
    let lastDigit = num % 10;     
    total = total + lastDigit;           
    num = Math.floor(num / 10);    
} while (num > 0);

console.log("The total of digits of " + originalNum + " is: " + total);

