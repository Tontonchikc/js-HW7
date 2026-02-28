let a = [1, 2, 3];
a[1] = 10; 
console.log(a)

let b = [1, 2, 3]
b[3] = 4;
console.log(b);

const numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (const number of numbers) {
  sum += number;
}
console.log(sum);

const numbers1 = [3, 7, 12, 5, 9];
for (let i = 0; i < numbers1.length; i++) {
  console.log(numbers1[i]);
}

const strings = ["Привіт", "Кіт", "JavaScript", "Хата", "Навчання"];
for (let i = 0; i < strings.length; i++) {
  if (strings[i].length > 5) {
    console.log(strings[i]);
  }
}

const numbers2 = [4, 17, 2, 89, 34, 56, 1, 99, 23, 8];
let max = numbers2[0];
for (let i = 1; i < numbers2.length; i++) {
  if (numbers2[i] > max) {
    max = numbers2[i];
  }
}
console.log(max);


const numbers3 = [10, 3, 25, 8, 44, 7, 12, 19, 6, 31];

for (let i = 0; i < numbers3.length; i++) {
  if (numbers3[i] % 2 === 0) {
    console.log(numbers3[i]);
  }
}