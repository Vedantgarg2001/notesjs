//array.map(callback(currentValue, index, array))
const numbers = [1, 2, 3, 4];
const squared = numbers.map(num => num * num);
console.log(squared); // [1, 4, 9, 16]


//array.filter(callback(currentValue, index, array))

const number = [1, 2, 3, 4, 5];
const evens = number.filter(num => num % 2 === 0);
console.log(evens); // [2, 4]

//array.reduce(callback(accumulator, currentValue, index, array), initialValue)
const numberss = [1, 2, 3, 4];
const sum = numberss.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 10


const numbersss = [3, 8, 2, 10, 6];

const max = numbersss.reduce((max, num) => (num > max ? num : max), numbers[0]);

console.log(max); // 1


// How reduce() Moves Through the Array:
// When you use reduce() with an initialValue, JavaScript behaves like this:

// Sets max (accumulator) to the initial value — here, 3.

// Starts looping from the next element in the array — i.e., index 1, value 8

// We gave numbers[0] (i.e., 3) as the initial value.

// So reduce() skips index 0 and starts comparing from index 1.

// This is how it "moves" to the next values — it's built into how reduce() works.