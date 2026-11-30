//q(1)
/*
var name =window.prompt("Enter your name:")
var age = Number(window.prompt("Enter your age:"))

var birthYear = 2026 - age

console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear)
*/

//q(2)
/*
var egp = Number(prompt("Enter in EGP:"))

var usd = egp / 47.22
var eur = egp / 54.35
var gbp = egp / 61.95

console.log(egp + " EGP = $" + " USD, €" + " EUR, £" + " gbp")
*/

//q(3)

/*
var num = Number(prompt("Enter a number:"))

if (num % 2 == 0) {
    console.log(num + " is an even number")
}
else {
    console.log(num + " is an odd number")
}
*/

//q(4)

/*
var hour = Number(window.prompt("Enter the Time"))

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!")
}
else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!")
}
else {
    console.log("Good evening!")
}
*/

//q(5)

/*
var score1 = Number(prompt("Enter first score:"))
var score2 = Number(prompt("Enter second score:"))
var score3 = Number(prompt("Enter third score:"))

var average = (score1 + score2 + score3) / 3

if (average >= 50) {
    console.log("Average: " + ", Status: Pass")
}
else {
    console.log("Average: " + ", Status: Fail")
}

*/

//q(6)

/*
var num1 = Number(prompt("Enter first number:"))
var num2 = Number(prompt("Enter second number:"))
var operator = prompt("Enter operator:")

var result

switch (operator) {
    case "+":
        result = num1 + num2
        break

    case "-":
        result = num1 - num2
        break

    case "*":
        result = num1 * num2
        break

    case "/":
        result = num1 / num2
        break

    default:
        result = "Invalid operator"
}

console.log(num1 + " " + operator + " " + num2 + " = " + result)
*/

//q(7)

/*
var num = Number(prompt("Enter a number:"))

for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i))
}
*/

//q(8)

/*
for (var i = 2; i <= 10; i += 2) {
    console.log(i)
}
*/

//q(9)
/*
var result = 1

for (var i = 5; i >= 1; i--) {
    result = result * i
}

console.log(result)
*/

//q(10)
/*
var n = 1

while (n * n <= 50) {
    n++
}

console.log(n)
*/

//q(11)
/*
var num1 = Number(prompt("Enter first number:"))
var num2 = Number(prompt("Enter second number:"))

num1 = num1 + num2
num2 = num1 - num2
num1 = num1 - num2

console.log("After Swapping: num1=" + num1 + ", num2=" + num2)
*/

//q(12)
/*
var age = Number(prompt("Enter your age:"))
var hasTicket = prompt("Do you have a ticket?")

var access = age >= 18 || hasTicket == "yes"

console.log("Access granted: " + access)

*/

//q(13)
/*
var a = Number(prompt("Enter first number:"))
var b = Number(prompt("Enter second number:"))
var c = Number(prompt("Enter third number:"))

var largest

if (a > b) {
    if (a > c) {
        largest = a
    }
    else {
        largest = c
    }
}
else {
    if (b > c) {
        largest = b
    }
    else {
        largest = c
    }
}

console.log("Largest number is: " + largest)
*/
//q(14)
/*
var hours = Number(prompt("Enter hours worked:"))
var rate = Number(prompt("Enter hourly rate:"))

var regular
var overtime

if (hours > 40) {
    regular = 40 * rate
    overtime = (hours - 40) * rate * 1.5
}
else {
    regular = hours * rate
    overtime = 0
}

var total = regular + overtime

console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total)

*/

//q(15)

/*
var weight = Number(prompt("Enter weight:"))
var height = Number(prompt("Enter height:"))

var bmi = weight / (height * height)

if (bmi < 18.5) {
    console.log("BMI: "+ " - Underweight")
}
else if (bmi < 25) {
    console.log("BMI: "+ " - Normal weight")
}
else if (bmi < 30) {
    console.log("BMI: "+ " - Overweight")
}
else {
    console.log("BMI: "+ " - Obese")
}
    */

//q(16)
/*
var amount = Number(prompt("Enter purchase amount:"))

var tax = amount * 0.10
var discount = 0

if (amount > 100) {
    discount = amount * 0.05
}

var finalPrice = amount + tax - discount

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice)
*/

//q(17)
/*
var operation = Number(prompt("1: Balance, 2: Withdraw, 3: Deposit"))

var currentBalance = 500
var amount

switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance)
        break

    case 2:
        amount = Number(prompt("Enter amount:"))
        currentBalance = currentBalance - amount
        console.log("Withdrew $" + amount + ". New balance: $" + currentBalance)
        break

    case 3:
        amount = Number(prompt("Enter amount:"))
        currentBalance = currentBalance + amount
        console.log("Deposited $" + amount + ". New balance: $" + currentBalance)
        break

    default:
        console.log("Invalid operation")
}
        */

//q(18)
/*
for (var i = 1; i <= 100; i++) {

    if (i % 3 == 0 && i % 5 == 0) {
        console.log("FizzBuzz")
    }
    else if (i % 3 == 0) {
        console.log("Fizz")
    }
    else if (i % 5 == 0) {
        console.log("Buzz")
    }
    else {
        console.log(i)
    }

}

*/

//q(19)

/*
var rows = Number(prompt("Enter number of rows:"))

for (var i = 1; i <= rows; i++) {

    var stars = ""

    for (var j = 1; j <= i; j++) {
        stars = stars + "*"
    }

    console.log(stars)
}

*/

//q(20)

/*
var num = prompt("Enter a number:")

var sum = 0

for (var i = 0; i < num.length; i++) {
    sum = sum + Number(num[i])
}

console.log("Sum of digits: " + sum)

*/