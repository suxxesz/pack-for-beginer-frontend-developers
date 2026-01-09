const calculator = {
    read() {
        this.a = Number(prompt('Введите первое число:', 0 ))//обращается к самому обьекту и задает ему конкретные значения 
        this.b = Number(prompt('Введите второе число:' , 0))//коротко, м ы получали доступ к обьекту и записывали туда значения переменных 

    },
    sum() {
        return this.a + this.b
    },
    mul() {
        return this.a - this.b
    },
}
console.log('calculator:', calculator)
calculator.read()
console.log('summ:', calculator.sum())
console.log('mul:', calculator.mul() )