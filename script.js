//...TYPE CONVERSION (1-10)...

// 1. Add 10 to input
let val1 = prompt("Number please:");
let result1 = Number(val1) + 10;
console.log(result1);

// 2. Sum of two inputs
let first = prompt("Num 1:");
let second = prompt("Num 2:");
console.log(Number(first) + Number(second));

// 3. To Boolean
let userInp = prompt("Type something:");
console.log(Boolean(userInp));

// 4. String to Num and Multiply
let data = "123";
let mult = Number(data) * 5;
console.log(mult);

// 5. Boolean to Number
let t = true;
let f = false;
console.log(Number(t), Number(f));

// 6. Non-empty string boolean
let msg = "hello";
console.log(Boolean(msg));

// 7. String subtraction
let a_str = "100";
let b_str = "50";
console.log(Number(a_str) - Number(b_str));

// 8. Null/Undefined check
console.log(Number(null));
console.log(Number(undefined));
console.log(Number(""));

// 9. String + Number
let x_val = "10";
let y_val = 20;
console.log(x_val + y_val); 

// 10. Comparison
let myStrNum = "25";
let check = Number(myStrNum) > 20;
console.log(check);


// ...IF/ELSE CONDITIONS (11-20)...

// 11. Voting
let age = prompt("Age?");
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

// 12. Positive/Negative
let n = -10;
if (n > 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}

// 13. Odd or Even
let num_val = 7;
if (num_val % 2 == 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// 14. Max of 3
let p = 5, q = 12, r = 8;
if (p > q && p > r) {
    console.log(p);
} else if (q > r) {
    console.log(q);
} else {
    console.log(r);
}

// 15. Weather
let t_val = prompt("Current Temp:");
if (t_val > 35) {
    console.log("Hot day");
} else if (t_val < 20) {
    console.log("Cold day");
} else {
    console.log("Normal");
}

// 16. Marks
let score = 40;
if (score >= 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// 17. Simple Login
let u = "admin";
let p_word = "321";
if (u == "admin" && p_word == "321") {
    console.log("Success");
} else {
    console.log("Fail");
}

// 18. Leap Year
let yr = 2024;
if (yr % 4 == 0) {
    console.log("Leap Year");
} else {
    console.log("No");
}

// 19. Greeting
let hr = 13;
if (hr < 12) {
    console.log("Morning");
} else if (hr < 17) {
    console.log("Afternoon");
} else {
    console.log("Evening/Night");
}

// 20. Tax calculation
let income = 45000;
if (income >= 50000) {
    console.log(income * 0.2);
} else if (income >= 30000) {
    console.log(income * 0.1);
} else {
    console.log("No Tax");
}


// ...LOOPS (21-30)...

// 21. 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 22. 10 to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// 23. Even 1-50
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}

// 24. Odd 1-50
for (let i = 1; i <= 50; i += 2) {
    console.log(i);
}

// 25. Table
let base = 5;
for (let i = 1; i <= 10; i++) {
    console.log(i + " x " + base + " = " + (i * base));
}

// 26. Sum 1-100
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);

// 27. Factorial
let f_num = 5;
let res = 1;
for (let i = 1; i <= f_num; i++) {
    res *= i;
}
console.log(res);

// 28. Count divisible by 5
let cnt = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 5 == 0) cnt++;
}
console.log(cnt);

// 29. Square
for (let i = 1; i <= 10; i++) {
    console.log(i * i);
}

// 30. Reverse
let myNum = 1234;
let rev = 0;
while (myNum > 0) {
    rev = (rev * 10) + (myNum % 10);
    myNum = Math.floor(myNum / 10);
}
console.log(rev);


// ...ARRAYS & OBJECTS (31-40)...

// 31. Array loop
let items = ["pen", "paper", "book"];
for (let item of items) {
    console.log(item);
}

// 32. Length
console.log(items.length);

// 33. Max in array
let my_list = [5, 12, 8, 20, 3];
let big = my_list[0];
for (let num of my_list) {
    if (num > big) big = num;
}
console.log(big);

// 34. Array Sum
let s = 0;
for (let v of my_list) s += v;
console.log(s);

// 35. Evens in array
let mix = [1, 4, 7, 10, 13];
for (let m of mix) {
    if (m % 2 == 0) console.log(m);
}

// 36. Object loop
let person = { name: "Hari", age: 26, city: "Tiruppur" };
for (let k in person) {
    console.log(k + " -> " + person[k]);
}

// 37. Key count
console.log(Object.keys(person).length);

// 38. Key check
console.log(person.hasOwnProperty("salary"));

// 39. Values only
console.log(Object.values(person));

// 40. Employee
let emp = {
    id: 1386,
    name: "Hariprakash",
    role: "Developer",
    dept: "IT"
};
console.log(emp);
