//Q1
let num = "123";
num = Number(num);
num = num + 7;
console.log(num);

// Q2
let input = 0;
if (!input) {
  console.log("Invalid");
}

// Q3
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 == 0) {
    continue;
  }
  console.log(numbers[i]);
}

//Q4
let number = [1, 2, 3, 4, 5];
let result = number.filter((n) => {
  return n % 2 == 0;
});
console.log(result);

//Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [...arr1, ...arr2];
console.log(arr3);

//Q6
let day = 7;
switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("your number is wrong");
}

//Q7;
let Arr = ["a", "ab", "abc"];
let Result = Arr.map((letter) => {
  return letter.length;
});
console.log(Result);

//Q8
function checkDivisable(num) {
  if (num % 3 == 0 && num % 5 == 0) {
    console.log("Divisable by both");
  } else {
    console.log("not Divisable by both");
  }
}

checkDivisable(12);

//Q9
let square = (n) => n * n;
console.log(square(6));

//Q10
const person = {
  name: "john",
  age: 25,
};

function personInfo(person) {
  const { name, age } = person; // ---> Destructuring
  return `${name} is ${age} years old`;
}

console.log(personInfo(person));

//Q11
function sum(...numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total;
}
console.log(sum(2, 4, 3, 2));

//Q12
function sendSuccess() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

sendSuccess().then((res) => {
  console.log(res);
});

//Q13
function FindMaxNumber(Array) {
  maxNumber = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (maxNumber < arr[i]) {
      maxNumber = arr[i];
    }
  }
  return maxNumber;
}

let arr = [1, 3, 7, 2, 4];
console.log(FindMaxNumber(arr));

//Q14

function Keys(Obj) {
  return Object.keys(Obj);
}

let user = {
  name: "john",
  age: 30,
};

console.log(Keys(user));

//Q15
function splitString(str) {
  return str.split(" ");
}

console.log(splitString("The quick brown fox"));
