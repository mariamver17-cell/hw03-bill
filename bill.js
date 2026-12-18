// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
// convert billText into a number
const bill = Number (billText);
// Find the leftover amount
const leftover = bill % friends;
// Calculate each friend's share
const share = (bill - leftover) / friends;
// Check if the number of friends is even
const isEven = friends % 2 === 0;
// Check if the wallet has enough money
const canPay = wallet >= share && bill > 0;
// Convert invalidNumber = Number ("ten");
// Display results
console.log("Total bill:", bill);
console.log("Leftover amount:", leftover);
console.log("Each friend's share:", share);
console.log("Is the number of friends even?", isEven);
console.log("Can the wallet cover the cost?", canPay);
// Number("ten") returns NaN because "ten" is not a numeric string
console.log("number ten:", invalidNumber);