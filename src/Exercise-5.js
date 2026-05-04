/* function calculateFactorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        var factorial = 1;
        for (var i = 2; i <= n; i++) {
            factorial *= i;
        }
        return factorial;
    }
} */
const calculateFactorial = n => n === 0 || n === 1 ? 1 : calculateFactorial(n - 1) * n;
console.log(calculateFactorial(5));
console.log(calculateFactorial(0));