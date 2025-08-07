//task 1//
let num1 = 3;
let num2 = 5;
let sum = num1 + num2;
document.writeIn("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

//task 2//
let sub = num2 - num1;
let mul = num1 * num2;
let div = num2 / num1;
let mod = num2 % num1;

document.writeIn("Subtraction of " + num2 + " and " + num1 + " is " + sub + "<br>");
document.writeIn("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");
document.writeIn("Division of " + num2 + " by " + num1 + " is " + div + "<br>");
document.writeIn("Modulus of " + num2 + " by " + num1 + " is " + mod + "<br>");

//task 3//
// a. Declare a variable
let value;

// b. Show value after variable declaration
document.writeIn("Value after variable declaration is: " + value + "<br>");
document.writeIn("Value after variable declaration is: " + value + "<br>");

// c. Initialize variable
value = 5;

// d. Show initial value
document.writeIn("Initial value: " + value + "<br>");

// e. Increment variable
value++;

// f. Show after increment
document.writeIn("Value after increment is: " + value + "<br>");

// g. Add 7
value += 7;

// h. Show value
document.writeIn("Value after addition is: " + value + "<br>");

// i. Decrement
value--;

// j. Show after decrement
document.writeIn("Value after decrement is: " + value + "<br>");

// k. Remainder after dividing by 3
let remainder = value % 3;
document.writeIn("The remainder is: " + remainder + "<br>");
  
//task 4//
let ticketPrice = 600;
let totalCost = ticketPrice * 5;
document.writeIn("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR<br>");

//task 5//
let tableNumber = 4;

document.writeIn("<h3>Table of " + tableNumber + "</h3>");
for (let i = 1; i <= 10; i++) {
    document.writeIn(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
}

//task 6//
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");

//task 7//
let item1Price = 650;
let item2Price = 100;
let item1Qty = 3;
let item2Qty = 7;
let shippingCharges = 100;

let totalCostCart = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;

document.writeIn("<h2>Shopping Cart</h2>");
document.writeIn("Price of item 1 is " + item1Price + "<br>");
document.writeIn("Quantity of item 1 is " + item1Qty + "<br>");
document.writeIn("Price of item 2 is " + item2Price + "<br>");
document.writeIn("Quantity of item 2 is " + item2Qty + "<br>");
document.writeIn("Shipping Charges " + shippingCharges + "<br><br>");
document.writeIn("Total cost of your order is " + totalCostCart);
