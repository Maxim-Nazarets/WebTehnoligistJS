function fibonacciSum() {

    let a = 0;
    let b = 1;
    let count = 0;
    let sum = 0;

    while (count < 10) {

        sum += a;

        let temp = a + b;
        a = b;
        b = temp;

        count++;
    }

    console.log("1. Сума перших 10 чисел Фібоначчі:", sum);

}

function sumPrimeNumbers() {

    let sum = 0;

    for (let i = 2; i <= 1000; i++) {

        let isPrime = true;

        for (let j = 2; j < i; j++) {

            if (i % j === 0) {
                isPrime = false;
                break;
            }

        }

        if (isPrime) {
            sum += i;
        }

    }

    console.log("2. Сума простих чисел:", sum);

}

function getDay() {

    let day = parseInt(prompt("Введіть число від 1 до 7"));

    switch (day) {

        case 1:
            console.log("Понеділок");
            break;

        case 2:
            console.log("Вівторок");
            break;

        case 3:
            console.log("Середа");
            break;

        case 4:
            console.log("Четвер");
            break;

        case 5:
            console.log("П'ятниця");
            break;

        case 6:
            console.log("Субота");
            break;

        case 7:
            console.log("Неділя");
            break;

        default:
            console.log("Невірне число");

    }

}

function oddLengthStrings() {

    let words = ["hello", "hi", "javascript", "cat", "dog"];

    let result = [];

    for (let i = 0; i < words.length; i++) {

        if (words[i].length % 2 !== 0) {
            result.push(words[i]);
        }

    }

    console.log("4. Рядки з непарною довжиною:", result);

}

const addOne = (numbers) => {

    let newArray = [];

    for (let i = 0; i < numbers.length; i++) {
        newArray.push(numbers[i] + 1);
    }

    return newArray;

};

function checkNumbers(a, b) {

    if (a + b === 10 || a - b === 10 || b - a === 10) {
        return true;
    }

    return false;

}
function runLab3() {

    fibonacciSum();

    sumPrimeNumbers();

    getDay();

    oddLengthStrings();

    console.log("5. Новий масив:", addOne([1, 2, 3, 4]));

    console.log("6. Перевірка чисел:", checkNumbers(7, 3));

}