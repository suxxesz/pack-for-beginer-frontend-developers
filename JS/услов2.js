const isMotivated = true
const isRich = true
const isHappy = true
const canWork = true

if (!isRich || isMotivated === true) {
    console.log('You can work')
}
else if (isHappy && canWork) {
    console.log('Самое время поработать!')
} else {
    console.log('Отдыхай, ты это заслужил!')
}