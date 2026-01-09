import { waitForSuccess } from "./modules2.js"
import { initTables } from "./modules4.js"
//Сущность со значениесм default может хранить имя , отличающееся от оригинального или вовсе , если при export default не указано имя ,а также  нужно экспортировать по другому:
//(вначале экспорта идет главная сущность , а потом в фигруных скобках другие сущности)
import initTabsAnotherName , {list} from "./modules.js"
//1.Чтобы импортировать все сущности файла в виде обьекта(и обращаться как с обьектом), необходимо использовать конструкцию(при выводе самого constants видны только экспотируемые переменные )
import * as constants from './moduleconstants.js'
//2.Если проект имеет сложную стрктуру , во избежание долгих путей можно использовать ре-эксопрт в другой файл 
export * from //путь до файла (функции с default нужно называть нормальным именем , иначе будет ошибка)
waitForSuccess()
  .then(() => console.log("🎉 Всё прошло успешно!"))
  .catch(err => console.error(err.message));

initTables()
initTabsAnotherName()
console.log(constants.APP_NAME)
console.log(constants.VERSION)
console.log(constants.debugMode)
constants.getAppInfo()  