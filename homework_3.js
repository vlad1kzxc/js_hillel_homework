function pow(x, y) {
    let result = 1;

    for (let i = 0; i < y; i++) {
        result = result * x;
    }

    return result;
}

const base = Number(prompt("Введіть число, яке будемо зводити у ступінь:"));
const exponent = Number(prompt("Введіть ступінь:"));

const calculationResult = pow(base, exponent);

console.log(calculationResult);
alert(calculationResult);