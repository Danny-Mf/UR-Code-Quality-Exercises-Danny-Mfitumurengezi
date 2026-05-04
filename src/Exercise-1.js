/* function calculateAverage(numbers) {
    var sum = 0;
    var count = 0;
    for (var i = 0; i < numbers.length; i++) {
        sum += numbers[i];
        count++;
    }
    var average = sum / count;
    return average; 
} */
const calculateAverage = numbers => numbers.reduce((sum, el) => sum + el, 0) / numbers.length

console.log(calculateAverage([1, 2, 3, 4, 5])); //3
console.log(calculateAverage([1, 3, 4, 5, 5, 6, 6])); //4.285714285714286