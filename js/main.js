const section = (title) => console.log(`\n=== ${title} ===`);

section("1. Значення різних типів");

const price = 2500;
const username = "Yehor";
const isStudent = false;
const skills = ["HTML", "CSS", "JavaScript"];
const user = {
  name: "Yehor",
  age: 28,
};
console.log("number: ", price, "->", typeof price);
console.log("string: ", username, "->", typeof username);
console.log("boolean: ", isStudent, "->", typeof isStudent);
console.log(
  "array: ",
  skills,
  "->",
  typeof skills,
  "| Array.isArray:",
  Array.isArray(skills),
);
console.log("object :", user, "->", typeof user);

section("2. Переприсвоєння і мутація");

let counter = 1;
console.log("counter до переприсвоєння :", counter);
counter = 2;
console.log("counter після переприсвоєння :", counter);

const userAlias = user;
console.log("user.age до мутації: ", user.age);
user.age = 30;
console.log("user.age після мутації: ", user.age);
console.log("Це той самий об'єкт (user === userAlias)", user === userAlias);

section("3. toFixed(2)");

const formatted = price.toFixed(2);
console.log("Результат toFixed(2) :", formatted);
console.log("Тип результату: ", typeof formatted);

section("4. NaN і некоректне перетворення");

const broken = Number("123abc");
console.log("Number(123abc): ", broken);
console.log("Number.isNan(broken): ", Number.isNaN(broken));

section("5. BigInt");

const start = 123n;
const result = start + 1n;

console.log("Початкове значення   :", start);
console.log(`Результат ${start}n + 1n  :`, result);
console.log(
  "Дорівнює 124n        :",
  result === 124n,
  "| typeof:",
  typeof result,
);
