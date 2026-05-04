/* function discount(totalAmount) {
    var disc;
    if (totalAmount > 100) {
        disc = totalAmount * 0.1;
    } else {
        disc = totalAmount * 0.
    }
    return disc;
} */

const discount = totalAmount => totalAmount > 100 ? totalAmount * 0.1 : totalAmount * 0.05;
console.log(discount(150));
console.log(discount(80));