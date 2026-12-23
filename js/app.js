console.log("Hello, JavaScript! from External file");

var a;
var b;
var c;

a = 100;
b = 200;
c = a + b;
console.log("The sum of a and b is: " + c);

var amount, money_100, money_50, money_2;
amount = 380;
money_100 = Math.floor(amount / 100);
money_50 = Math.floor((amount - (money_100 * 100)) / 50);
money_2 = Math.floor((amount - (money_100 * 100) - (money_50 * 50)) / 2);
console.log("Number of 100 notes: " + money_100);
console.log("Number of 50 notes: " + money_50);
console.log("Number of 2 notes: " + money_2);



amount = 60;
money_100 = Math.floor(amount / 100);
console.log("Number of 100 notes: " + money_100);
money_50 = Math.floor((amount - (money_100 * 100)) / 50);
console.log("Number of 50 notes: " + money_50);