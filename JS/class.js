//1.Инициализация класса
class Student {
    //1. МОжно указать по умолчанию значения свойств
    name = 'Unknown';
    age = 0;

    //2.Конструктор класса - метод, вызываемый при создании нового экземпляра класса
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }//ЗАПОМНИТЬ! В классе можно объявлять только методы, для свойств нужно использовать constructor или поля класса и запятая между ними не ставится
    //3. Методы класса - функции, которые определяют поведение объектов класса
    logAge () {
        console.log(this.age)
    }
    logName () {
        console.log(this.name)
    }
    //Всегда используй this для обращения к свойствам и методам класса
}
const student1 = new Student('Alex', 20);
console.log(student1.name); // Alex

student1.logName(); // Alex
student1.logAge(); // 20
//Геттеры и сеттеры - специальные методы для получения и установки значений свойств класса
class Human {
    #street = null // приватное свойство (ES2022), полный запрет на доступ вне класса
    constructor(name, age, isHasCar) {
        this._name = name; // приватное свойство (по соглашению)
        this._age = age; // приватное свойство (по соглашению)
        this.isHasCar = isHasCar; // публичное свойство

        this._somePrivateMethod(); // вызов приватного метода внутри конструктора
    }
    //Приватное свойство - свойство, которое не должно быть доступно напрямую из вне класса (по соглашению, начинается с _) тоесть это сущность относитсья к внутренней механике класс и самостотятельнол к ней обращаться не стоит
    //Сеттер - метод для установки значения свойства
    set city(value) {//в параметр value попадет значение, которое мы передаем при вызове сеттера
        const firstLetter = value[0].toUpperCase();//получаем первый символ строки
        const fromSecondLetter = CSSFontFeatureValuesRule.slice(1).toLowerCase();//получаем оставшуюся часть строки
        this._city = `${firstLetter}${fromSecondLetter}`;//устанавливаем значение приватного свойства
    }
    get city() {

        return `Г.${his._city}`;//возвращаем значение приватного свойства
    }
    set street(value) {
        this.#street = `улица ${value}`; // удаляем пробелы по краям и устанавливаем значение приватного свойства
    }
    get street() {
        return this.#street; // возвращаем значение приватного свойства
    }
}

const human1 = new Human('John', 30, true);
human1.city = 'new york'; // вызов сеттера для установки значения свойства
console.log(human1.city); // вызов геттера для получения значения свойства, Г.New york
human1._somePrivateMethod() // Ошибка: _somePrivateMethod не доступен вне класса

//4. static методы и свойства - можно использовать без создания экземпляра класса , но внутри класса к ним нельзя обратиться через this
class MathUtil {
    static PI = 3.14159; // статическое свойство
    static square(x) { // статический метод
        return x * x;
    }
}
//5. Наследование классов - создание нового класса на основе существующего
class Person {
    constructor(name , age) {
        this.name = name
        this.age = age
    }

    canWalk() {
        console.log(`${this.name} can walk`)
    
    }
    canThink() {
        console.log(`${this.name} can think`)
    }
}
class Developer //ключевое слово extends указывает, что класс Developer наследует свойства и методы класса Person
    extends Person {
        //ЧТобы изменить наследуемый элемент класса , его нужно переопределить в дочернем классе 
    canCodding() {
        console.log(`${this.name} can coding`)
    }
    canWalk() { //переопределение метода canWalk
        super.canWalk() // вызов родительского метода canWalk - super обращается к родительскому классу Person , чтобы вызвать его метод canWalk и добавить к нему дополнительную логику
        console.log(`${this.name} can walk and run slow`)
    }
}
const firstDeveloper = new Developer('Alice', 25)
console.log(firstDeveloper.name) // Alice
firstDeveloper.canWalk() // Alice can walk
firstDeveloper.canThink() // Alice can think
firstDeveloper.canCodding() // Alice can coding


class JavaScriptDeveloper extends Developer {
    constructor(name, age, framework) {
        super(name,age) // вызов конструктора родительского класса Developer для инициализации name и age
        this.framework = framework // инициализация нового свойства framework
}
}