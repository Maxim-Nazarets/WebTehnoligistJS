function findNumbers() {

    let numbers = [4, 10, 2, 8, 15];

    let min = numbers[0];
    let max = numbers[0];

    for (let i = 0; i < numbers.length; i++) {

        if (numbers[i] < min) {
            min = numbers[i];
        }

        if (numbers[i] > max) {
            max = numbers[i];
        }

    }

    console.log("Мінімальне число:", min);
    console.log("Максимальне число:", max);

}

function compareStudents() {

    let student1 = {name: "Ivan", age: 20};
    let student2 = {name: "Petro", age: 22};

    if (student1.age === student2.age) {
        console.log("Вік однаковий");
    } else {
        console.log("Вік різний");
    }

}

function checkNumber() {

    let num = 15;

    if (num >= 10 && num <= 20) {
        console.log("Число в діапазоні");
    } else {
        console.log("Число не в діапазоні");
    }

}

function changeState() {

    let state = true;

    state = !state;

    console.log("Новий стан:", state);

}

function studentGradeIf() {

    let grade = 80;

    if (grade >= 90) {
        console.log("Відмінно");
    }
    else if (grade >= 75) {
        console.log("Добре");
    }
    else if (grade >= 60) {
        console.log("Задовільно");
    }
    else {
        console.log("Незадовільно");
    }

}

function studentGradeTernary() {

    let grade = 80;

    let result =
        grade >= 90 ? "Відмінно" :
            grade >= 75 ? "Добре" :
                grade >= 60 ? "Задовільно" :
                    "Незадовільно";

    console.log(result);

}

function getSeason() {

    let month = 4;

    if (month === 12 || month === 1 || month === 2) {
        console.log("Зима");
    }
    else if (month >= 3 && month <= 5) {
        console.log("Весна");
    }
    else if (month >= 6 && month <= 8) {
        console.log("Літо");
    }
    else {
        console.log("Осінь");
    }

}
function runTasks() {

    findNumbers();
    compareStudents();
    checkNumber();
    changeState();
    studentGradeIf();
    studentGradeTernary();
    getSeason();

}