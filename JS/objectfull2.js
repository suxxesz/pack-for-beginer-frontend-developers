const obj1 = {
     name: 'Андрей',
     age:  10,
}
const obj2 = {
     name: 'Андрей',
     age:  10,
}
const areObjectEqual = (object1,object2) => {
    const keys = Object.keys(object1)//Обращение к ключам обьекта
    const keys2 = Object.keys(object2)

if(keys.lenght !== keys2.lenght){
     return false
}
for (keys in object1){
     const value1 = object1[keys]
     const value2 = object2[keys]
     const areValuesObjects =
       typeof value1 === 'object' && typeof value2 === 'object'
     
       if(areValuesObjects === true){
          return areObjectEqual(value1,value2)
       }
       if(value1 !== value2){
          return false
       }
}
     return true
}
console.log(
     'Равны ли обьекты в obj1 ип obj2:',
     areObjectEqual(obj1,obj2)
)