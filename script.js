//////Chap 21-25
///Task 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName + "!");

// ///Task 2
var favoritePhone = prompt("Enter your favorite mobile phone model:");
document.write("Favorite phone is: " + favoritePhone + "<br>");
document.write("Length of String: " + favoritePhone.length + "<br><br>");

// ///Task 3
var word = "Pakistani";
var indexN = word.indexOf("n");
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + indexN + "<br><br>");

///Task 4
var str = "Hello World";
var lastIndexL = str.lastIndexOf("l");
document.write("String: " + str + "<br>");
document.write("Last index of 'l': " + lastIndexL + "<br><br>");

// ///Task 5
var word = "Pakistani";
var charAt3 = word.charAt(3);
document.write("String: " + word + "<br>");
document.write("Character at Index 3: " + charAt3 + "<br><br>");

///Task 6
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat(" ", lastName);
alert("Hello " + fullName + "!");

///Task 7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");

// ///Task 8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var searchWord = "and";
var replacement = "&";

var result = "";
var i = 0;

while (i < message.length) {
    if (message.slice(i, i + searchWord.length) === searchWord) {
        result += replacement;
        i += searchWord.length;
    } else {
        result += message[i];
        i++;
    }
}
document.write(result + "<br><br>");

// ///Task 9
var integerString = "472"
document.write("Value: " + integerString + "<br>");
document.write("Type: " + typeof (integerString) + "<br>");

var num = Number(integerString);
document.write("Value: " + num + "<br>");
document.write("Type: " + typeof (num) + "<br><br>");

// ///Task 10
let userInput = prompt("Enter any word:");

let upperCaseInput = userInput.toUpperCase();

document.writeln("User input: " + userInput + "<br>");
document.writeln("Upper case: " + upperCaseInput + "<br><br>");


// ///Task 11
let Input = prompt("Enter any word:");

let firstLetter = Input.slice(0, 1).toUpperCase();
let remainingLetters = Input.slice(1).toLowerCase();

let titleCase = firstLetter + remainingLetters;

document.writeln("User input: " + Input + "<br>");
document.writeln("Title case: " + titleCase + "<br><br>");

// ///Task 12
var number = 35.36;

let numStr = number.toString();
let finalResult = numStr.replace(".", "");
document.writeln("Number: " + number + "<br>");
document.writeln("Result: " + finalResult + "<br><br>");

// ///Task 13
var username = prompt("Enter your username:");

var isValid = true;

for (var i = 0; i < username.length; i++) {
    var charCode = username.charCodeAt(i);

    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        isValid = false;
        break;
    }
}

if (!isValid) {
    alert("Please enter a valid username");
} else {
    alert("Username is valid");
}

// ///Task 14
var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];

var userItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?")
    .toLowerCase();

var index = bakery.indexOf(userItem);

if (index !== -1) {
    document.write(userItem + " is <b>available</b> at index " + index + " in our bakery");
} else {
    document.write("We are sorry. " + userItem + " is <b>not available</b> in our bakery" + "<br><br>");
}

// ///Task 15
var password = prompt("Enter Password:");

var hasAlphabet = false;
var hasNumber = false;

// Show entered password
document.write("Entered Password: " + password + "<br>");

// Condition 1: Length check
if (password.length < 6) {
    document.write("Password must be at least 6 characters long <br>");
    document.write("Please enter a valid password" + "<br><br>");
}
else {

    // Condition 2: First character should not be number
    var firstCharCode = password.charCodeAt(0);

    if (firstCharCode >= 48 && firstCharCode <= 57) {
        document.write("Password cannot begin with a number <br>");
        document.write("Please enter a valid password" + "<br><br>");
    }
    else {

        // Check alphabets & numbers using ASCII
        for (var i = 0; i < password.length; i++) {

            var code = password.charCodeAt(i);

            // A-Z (65–90) OR a-z (97–122)
            if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
                hasAlphabet = true;
            }

            // 0-9 (48–57)
            if (code >= 48 && code <= 57) {
                hasNumber = true;
            }
        }

        if (hasAlphabet && hasNumber) {
            document.write("Password is valid");
        } else {
            document.write("Password must contain alphabets and numbers <br>");
            document.write("Please enter a valid password" + "<br><br>");
        }
    }
}

// ///Task 16
var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}
document.write("<br>");

// ///Task 17
var user = prompt("Enter any word:");

var lastChar = user.charAt(user.length - 1);

document.write("User input: " + user + "<br>");
document.write("Last character of input: " + lastChar + "<br><br>");

// ///Task 18
var text = "The quick brown fox jumps over the lazy dog";

var lowerText = text.toLowerCase();

var words = lowerText.split(" ");

var count = 0;

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'" + "<br><br>");

// //////Chap 26-30
// ///Task 1
var num = prompt("Enter a positive number:");
num = parseFloat(num);

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num) + "<br><br>");

///Task 2
var num = prompt("Enter a negative floating point number:");
num = parseFloat(num);

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num) + "<br><br>");

///Task 3
var num = prompt("Enter a number:");
num = parseFloat(num);

var absValue = Math.abs(num);

document.write("The absolute value of " + num + " is " + absValue + "<br><br>");

///Task 4
var dice = Math.floor(Math.random() * 6) + 1;

document.write("Random dice value: " + dice + "<br><br>");

///Task 5
var coin = Math.floor(Math.random() * 2) + 1;

document.write(coin + "<br>");

if (coin === 2) {
    document.write("Random coin value: Heads" + "<br><br>");
} else {
    document.write("Random coin value: Tails" + "<br><br>");
}

///Task 6
var randomNum = Math.floor(Math.random() * 100) + 1;

document.write("Random number between 1 and 100: " + randomNum + "<br><br>");

///Task 7
var weight = prompt("Enter your weight in kilograms");

var userWeight = parseFloat(weight);

document.write("The weight of user is " + userWeight + " kilograms" + "<br><br>");

///Task 8
var secretNumber = Math.floor(Math.random() * 10) + 1;

var userNumber = prompt("Enter a number between 1 and 10");

userNumber = parseInt(userNumber);

if (userNumber === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
} else {
    alert("Try again!");
}

//////Chap 31-34
///Task 1
var currentDate = new Date();
var formattedDate = currentDate.toString().replace("Pakistan Standard Time", "PKT");
document.write(formattedDate + "<br><br>");

///Task 2
var now = new Date();
var monthIndex = now.getMonth();

var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

alert("Current month: " + months[monthIndex]);

///Task 3
var now = new Date();
var dayIndex = now.getDay();

var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

alert("Today is " + days[dayIndex]);

///Task 4
var now = new Date();
var day = now.getDay();

if (day === 0 || day === 6) {
    alert("It's Fun day");
}

///Task 5
var today = new Date();
var date = today.getDate();

if (date < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

///Task 6
var currentDate = new Date();

var currentDateStr = currentDate.toString().replace("Pakistan Standard Time", "PKT");

var milliseconds = currentDate.getTime();
var minutes = milliseconds / (1000 * 60);

document.write("Current Date: " + currentDateStr + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + milliseconds + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutes + "<br><br>");

///Task 7
var now = new Date();
var hour = now.getHours();

if (hour < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}

///Task 8
var laterDate = new Date(2020, 11, 31);
var laterDateStr = laterDate.toString().replace("Pakistan Standard Time", "PKT");
document.write("Later date: " + laterDateStr + "<br><br>");

///Task 9
var ramadanStart = new Date("June 18, 2015");
var today = new Date();

var diff = today.getTime() - ramadanStart.getTime();

var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));

alert(daysPassed + " days have passed since 1st Ramadan, 2015");

///Task 10
var referenceDate = new Date();
var start2015 = new Date("January 1, 2015");

var referenceDateStr = referenceDate.toString().replace("Pakistan Standard Time", "PKT");

var diff = referenceDate.getTime() - start2015.getTime();
var seconds = Math.floor(diff / 1000);

document.write("On reference date " + referenceDateStr + ",<br>");
document.write(seconds + " seconds had passed since beginning of 2015" + "<br><br>");

///Task 11
var currentDate = new Date();

var oneHourAgo = new Date();
oneHourAgo.setHours(currentDate.getHours() - 1);

var currentDateStr = currentDate.toString().replace("Pakistan Standard Time", "PKT");
var oneHourAgoStr = oneHourAgo.toString().replace("Pakistan Standard Time", "PKT");

document.write("Current date: " + currentDateStr + "<br>");
document.write("1 hour ago, it was: " + oneHourAgoStr + "<br><br>");

///Task 12
var currentDate = new Date();
var pastDate = new Date();
pastDate.setFullYear(currentDate.getFullYear() - 100);

var currentDateStr = currentDate.toString().replace("Pakistan Standard Time", "PKT");
var pastDateStr = pastDate.toString().replace("Pakistan Standard Time", "PKT");

alert("Current date: " + currentDateStr + "\n100 years back, it was: " + pastDateStr);

///Task 13
var age = prompt("Enter your age");

var currentYear = new Date().getFullYear();

var birthYear = currentYear - age;

document.write("Your age is: " + age + "<br>");
document.write("Your birth year is: " + birthYear);

///Task 14
var customerName = "Umaima Aslam";
var currentMonth = "March";
var numberOfUnits = 410;
var chargesPerUnit = 16;

var netAmount = numberOfUnits * chargesPerUnit;
var latePayment = 350;

var grossAmount = netAmount + latePayment;

document.write("<h1>K-Electric Bill</h1>");

document.write("Customer Name: " + customerName + "<br>");
document.write("Current Month: " + currentMonth + "<br>");
document.write("Number of Units: " + numberOfUnits + "<br>");
document.write("Charges per Unit: " + chargesPerUnit + "<br><br>");

document.write("Net Amount Payable (within Due Date): " + netAmount + "<br>");
document.write("Late Payment Surcharge: " + latePayment + "<br>");
document.write("Gross Amount Payable (after Due Date): " + grossAmount + "<br><br>");

//////Chap 35-38
///Task 1
function displayCurrentDateTime() {
    var now = new Date();
    var nowStr = now.toString().replace("Pakistan Standard Time", "PKT");

    document.write(nowStr + "<br><br>");
}
displayCurrentDateTime();

///Task 2
function greetUser(firstName, lastName) {
    var fullName = firstName + " " + lastName;
    alert("Hello, " + fullName + "!");
}
greetUser("Umaima", "Aslam");

///Task 3
function addNumbers(num1, num2) {
    return num1 + num2;
}

var a = parseFloat(prompt("Enter first number:"));
var b = parseFloat(prompt("Enter second number:"));
document.write("Sum: " + addNumbers(a, b) + "<br><br>");

///Task 4
function calculator(num1, num2, operator) {
    var result;
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 !== 0) {
                result = num1 / num2;
            } else {
                result = "Error: Division by zero";
            }
            break;
        case '%':
            result = num1 % num2;
            break;
        default:
            result = "Invalid operator";
    }
    document.write("Result: " + result + "<br><br>");
    return result;
}

var num1 = parseFloat(prompt("Enter first number:"));
var num2 = parseFloat(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /, %):");

calculator(num1, num2, operator);

///Task 5
function square(num) {
    return num * num;
}
document.write("Square of 6: " + square(6) + "<br><br>");

///Task 6
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    var fact = 1;
    for (var i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}
document.write("Factorial of 5: " + factorial(5) + "<br><br>");

///Task 7
function displayCounting(start, end) {
    document.write("Counting: ");
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}
var startNum = parseInt(prompt("Enter start number:"));
var endNum = parseInt(prompt("Enter end number:"));

displayCounting(startNum, endNum);

///Task 8
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(num) {
        return num * num;
    }

    var hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));

    document.write("Base: " + base + "<br>");
    document.write("Perpendicular: " + perpendicular + "<br>");
    document.write("Hypotenuse: " + hypotenuse + "<br><br>");

    return hypotenuse;
}
var baseInput = parseFloat(prompt("Enter the base of the triangle:"));
var perpendicularInput = parseFloat(prompt("Enter the perpendicular of the triangle:"));

calculateHypotenuse(baseInput, perpendicularInput);

///Task 9
function rectangleArea(width, height) {
    return width * height;
}

// i. Passing arguments as values
document.write("Area (values): " + rectangleArea(5, 10) + "<br>");

// ii. Passing arguments as variables
var w = 7;
var h = 3;
document.write("Area (variables): " + rectangleArea(w, h) + "<br><br>");

///Task 10
function isPalindrome(str) {
    var cleaned = str.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
    var reversed = cleaned.split("").reverse().join("");

    return cleaned === reversed;
}

var input = prompt("Enter a word or phrase to check for palindrome:");
if (isPalindrome(input)) {
    document.write("'" + input + "' is a palindrome.<br><br>");
} else {
    document.write("'" + input + "' is not a palindrome.<br><br>");
}

///Task 11
function toTitleCase(str) {
    return str.split(" ").map(function (word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(" ");
}
var exampleStr = 'the quick brown fox';
var result = toTitleCase(exampleStr);

document.write("Original: " + exampleStr + "<br>");
document.write("Title Case: " + result + "<br><br>");

///Task 12
function findLongestWord(str) {
    var words = str.split(" ");
    var longest = "";

    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}

var exampleStr = 'Web Development Tutorial';
var result = findLongestWord(exampleStr);

document.write("String: " + exampleStr + "<br>");
document.write("Longest Word: " + result + "<br><br>");

///Task 13
function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {

        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}
var exampleStr = 'JSResourceS.com';
var letterToCount = 'o';
var result = countLetter(exampleStr, letterToCount);

document.write("String: " + exampleStr + "<br>");
document.write("Letter to count: '" + letterToCount + "'<br>");
document.write("Occurrences: " + result + "<br><br>");

///Task 14
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    circumference = circumference.toFixed(2);
    document.write("The circumference is " + circumference + "<br>");
}

function calcArea(radius) {
    var area = Math.PI * radius * radius;
    area = area.toFixed(2);
    document.write("The area is " + area + "<br><br>");
}
var radiusInput = parseFloat(prompt("Enter the radius of the circle:"));

calcCircumference(radiusInput);
calcArea(radiusInput);

//////Chap 39-42
///Task 1
function power(a, b) {
    var result = 1;
    var i = 1;

    while (i <= b) {
        result = result * a;
        i++;
    }

    return result;
}

var base = 2;
var exponent = 5;

var answer = power(base, exponent);
document.write("Result: " + answer + "<br><br>");

///Task 2
function isLeapYear(year) {

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return true;
    } else {
        return false;
    }
}

var year = prompt("Enter a year:");

if (isLeapYear(year)) {
    document.write(year + " is a Leap Year" + "<br><br>");
} else {
    document.write(year + " is NOT a Leap Year" + "<br><br>");
}

///Task 3
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function calculateArea(a, b, c) {
    var s = calculateS(a, b, c);
    var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    return area;
}

function mainTriangle() {
    var valid = false;
    var a, b, c;

    while (!valid) {
        a = parseFloat(prompt("Enter side a of triangle:"));
        b = parseFloat(prompt("Enter side b of triangle:"));
        c = parseFloat(prompt("Enter side c of triangle:"));

        if (a + b > c && a + c > b && b + c > a) {
            valid = true;
        } else {
            alert("Invalid triangle sides. Please enter again.");
        }
    }

    var area = calculateArea(a, b, c);
    document.write("Area of the triangle is: " + area.toFixed(2) + "<br><br>");
}

mainTriangle();

///Task 4
function calculateAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function calculatePercentage(m1, m2, m3) {
    var totalMarks = 300;
    var obtainedMarks = m1 + m2 + m3;
    return (obtainedMarks / totalMarks) * 100;
}

function mainFunction() {
    var marks1 = parseFloat(prompt("Enter marks of subject 1:"));
    var marks2 = parseFloat(prompt("Enter marks of subject 2:"));
    var marks3 = parseFloat(prompt("Enter marks of subject 3:"));

    var avg = calculateAverage(marks1, marks2, marks3);
    var percent = calculatePercentage(marks1, marks2, marks3);

    document.write("Average Marks: " + avg.toFixed(2) + "<br>");
    document.write("Percentage: " + percent.toFixed(2) + "%" + "<br><br>");
}

mainFunction();

///Task 5
function myIndexOfAll(str, char) {
    var i = 0;
    var indexes = [];
    while (i < str.length) {
        if (str[i] === char) {
            indexes.push(i);
        }
        i++;
    }
    return indexes;
}

function mainIndexOfAll() {
    var text = prompt("Enter a string:");
    var searchChar = prompt("Enter a single character to search:");

    var allIndexes = myIndexOfAll(text, searchChar);

    if (allIndexes.length > 0) {
        document.write("Character '" + searchChar + "' found at index(es): " + allIndexes.join(", ") + "<br><br>");
    } else {
        document.write("Character '" + searchChar + "' not found in the string." + "<br><br>");
    }
}

mainIndexOfAll();

///Task 6
function removeVowels(sentence) {
    var result = "";
    var i = 0;

    while (i < sentence.length) {
        var char = sentence[i];
        if (!("aeiouAEIOU".includes(char))) {
            result += char;
        }
        i++;
    }

    return result;
}

function mainRemoveVowels() {
    var sentence = prompt("Enter a sentence (max 25 characters):");

    if (sentence.length > 25) {
        alert("Sentence is too long! Limiting to first 25 characters.");
        sentence = sentence.substring(0, 25);
    }

    var noVowels = removeVowels(sentence);
    document.write("Original Sentence: " + sentence + "<br>");
    document.write("After Removing Vowels: " + noVowels + "<br><br>");
}

mainRemoveVowels();

///Task 7
function isVowel(char) {
    switch (char.toLowerCase()) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            return true;
        default:
            return false;
    }
}

function countSuccessiveVowels(text) {
    var i = 0;
    var count = 0;
    var pairs = [];

    while (i < text.length - 1) {
        if (isVowel(text[i]) && isVowel(text[i + 1])) {
            count++;
            pairs.push(text[i] + text[i + 1]);
            i += 2;
        } else {
            i++;
        }
    }

    return { count: count, pairs: pairs };
}

function mainSuccessiveVowels() {
    var text = prompt("Enter a line of text:");
    var result = countSuccessiveVowels(text);

    document.write("Total successive vowel pairs: " + result.count + "<br>");
    if (result.count > 0) {
        document.write("Pairs found: " + result.pairs.join(", ") + "<br><br>");
    } else {
        document.write("No successive vowels found." + "<br><br>");
    }
}

mainSuccessiveVowels();

///Task 8
function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

function mainDistance() {
    var km = parseFloat(prompt("Enter distance between two cities (in km):"));

    if (isNaN(km) || km < 0) {
        alert("Please enter a valid positive number.");
        return;
    }

    document.write("Distance in Meters: " + toMeters(km) + " m<br>");
    document.write("Distance in Feet: " + toFeet(km).toFixed(2) + " ft<br>");
    document.write("Distance in Inches: " + toInches(km).toFixed(2) + " in<br>");
    document.write("Distance in Centimeters: " + toCentimeters(km) + " cm<br>" + "<br>");
}

mainDistance();

///Task 9
function calculateOvertimeHours(totalHours) {
    if (totalHours > 40) {
        return Math.floor(totalHours - 40);
    } else {
        return 0;
    }
}

function calculateOvertimePay(overtimeHours) {
    const ratePerHour = 12.00;
    return overtimeHours * ratePerHour;
}

function mainOvertime() {
    var totalHours = parseInt(prompt("Enter total hours worked by the employee:"), 10);

    if (isNaN(totalHours) || totalHours < 0) {
        alert("Please enter a valid positive number for hours.");
        return;
    }

    var overtimeHours = calculateOvertimeHours(totalHours);
    var overtimePay = calculateOvertimePay(overtimeHours);

    document.write("Total Hours Worked: " + totalHours + "<br>");
    document.write("Overtime Hours: " + overtimeHours + "<br>");
    document.write("Overtime Pay: Rs. " + overtimePay.toFixed(2) + "<br><br>");
}

mainOvertime();

///Task 10
function notes100(amount) {
    return Math.floor(amount / 100);
}

function notes50(amount) {
    return Math.floor(amount / 50);
}

function notes10(amount) {
    return Math.floor(amount / 10);
}

function mainCurrencyNotes() {
    var amount = parseInt(prompt("Enter the amount to withdraw (in hundreds):"), 10);

    if (isNaN(amount) || amount <= 0 || amount % 10 !== 0) {
        alert("Please enter a valid amount in multiples of 10.");
        return;
    }

    var hundreds = notes100(amount);
    var remainderAfter100 = amount - hundreds * 100;

    var fifties = notes50(remainderAfter100);
    var remainderAfter50 = remainderAfter100 - fifties * 50;

    var tens = notes10(remainderAfter50);

    document.write(" <b> You will have " + hundreds + " hundred notes " + fifties + " fifty notes " + tens + " ten notes. </b>");
}

mainCurrencyNotes();