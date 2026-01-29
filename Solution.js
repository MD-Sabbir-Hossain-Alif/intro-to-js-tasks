//* Task - 1 Solution:
//  TODO: You went to the supermarket to buy some oranges and apples.Calculate how much money the shopkeeper will return.

const money = 1000;
const orangePrice = 300;
const applePrice = 400;

const totalCost = orangePrice + applePrice;
const remainMoney = money - totalCost;

console.log(remainMoney); // Output: 300

/* ------------------------------ Task Divider ------------------------------ */
//* Task - 2 Solution:
//  TODO: Write a program to calculate the average marks of Mathematics, Biology, Chemistry, Physics, and Bangla of a student.

// Here i try to DRY my code using function
const studentMarks = {
    mathematics: 75.25,
    biology: 65,
    chemistry: 80,
    physics: 35.45,
    bangla: 99.50
}
const marks = Object.values(studentMarks);

function average(props) {
    let sum = 0;
    for (let num of props) {
        sum += num;
    }
    return sum / props.length;
}

console.log(average(marks).toFixed(2)); // Output: 71.04

/* ------------------------------ Task Divider ------------------------------ */
//* Task - 3 Solution:
//  TODO: You task is to divide the given number by 5 and show the remainder as the output.

const number = 119;
const remainder = 119 % 5;

console.log(remainder); // Output: 4

/* ------------------------------ Task Divider ------------------------------ */
//* Task - 4 Solution:
//  TODO: What will be the result of the following codes:

var a = isNaN('11');
var b = isNaN(2 - 10);

console.log(a,b); // Output: false false

// Explaination: isNaN chack provided value is "Not A Number". in js type coercion
// is a common incident so isNaN implicitly converts string to Number type.
// and variable b isNaN() value is number. so it output is false and false.