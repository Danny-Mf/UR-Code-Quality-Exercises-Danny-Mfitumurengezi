/* function findEvenNumbers(numbers) {
    var evenNumbers = [];
    for (var i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            evenNumbers.push(numbers[i]);
        }
    }
    return evenNumbers;
} */
const findEvenNumbers = numbers => numbers.filter(num => num % 2 === 0);
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(findEvenNumbers([10, 15, 20, 25, 30]));