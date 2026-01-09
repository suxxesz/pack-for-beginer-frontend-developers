const message = "Hello, world!";

alert(message) //Показывает всплывающее окно на сайте 
alert("Its my personal WEB-project") //Показывает всплывающее окно на сайте
alert("Nice to meet you!") //Показывает всплывающее окно на сайте

const userName = prompt("What is your name?" , "enter the name:") //Показывает окно с полем для ввода текста
if (userName == "Kirill"|| userName == "kirill") {
    alert("Hello, Kirill! Nice to see you again!")
    console.log('Welcome, creator! ' )
}
else {
console.log('Name: ' + userName + ' ! Welcome to my WEB-project! ')
}
const alertPage = confirm("Lets start ?") //Показывает окно с кнопками ОК и Отмена
if (alertPage == true) {
    alert("Lets go!")
    console.log('User agreed to start the project. ')
}