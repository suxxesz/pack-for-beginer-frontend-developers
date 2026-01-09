//cинтаксис импортирования в файл
import { tabsSelector , list , } from "./modules.js"

export function initTables () {
    console.log('Эта функция выполняется из файла modules4')
}
initTables()
tabsSelector['isAdmin'] = true
console.log(tabsSelector)
list.push( (a, b) => {
        if(a === 0 || b === 0 ){
            return console.error('Ошибка!');
        }
        else { 
            const result = setTimeout(() => {console.log("Сумма чисел :" ,a + b)} , 4000)
            return result
        }
        } 
)

list[0](+prompt() , +prompt())
console.log('Текущиe данные:')