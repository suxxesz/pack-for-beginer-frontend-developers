const buttonElement = document.querySelector('button')

//События мыши(наведение и отведение курсора)
//В event можно обратиться к event.target и eventRealtedTarget(элемент на который переш курсор)

buttonElement.addEventListener('click' , (event) => {
    console.log('Клик')
})
buttonElement.addEventListener('mousemove' , (event) => {
    console.log('Курсор над элементом')
    console.log('Элемент над которым оставили курсор', event.target)
})
buttonElement.addEventListener('mouseover' , (event) => {
    console.log('Навели на элемент')
    console.log('Элемент на который курсор', event.target)
    console.log('Элемент на который перешел курсор', event.relatedTarget)
})
buttonElement.addEventListener('mouseout' , (event) => {
    console.log('Увели с элемента')
    console.log('Элемент с которого сняли курсор', event.target)
    console.log('Элемент на который перешел курсор', event.relatedTarget)
})

//Но возникают проблеммы с влоежнными элементами при mouseover И mouseout , поэтому существуют более точные методы mouseenter и mouseleave

buttonElement.addEventListener('mouseenter' , (event) => {
    console.log('Навели на элемент')
    console.log('Элемент на который курсор', event.target)
    console.log('Элемент на который перешел курсор', event.relatedTarget)
})
buttonElement.addEventListener('mouseleave' , (event) => {
    console.log('Увели с элемента')
    console.log('Элемент с которого сняли курсор', event.target)
    console.log('Элемент на который перешел курсор', event.relatedTarget)
})

//События mousedown(нажатие) , mouseup(отпускание) , и click(коимбинация)
buttonElement.addEventListener('mousedown' , (event) => {
})
buttonElement.addEventListener('mouseup' , (event) => {
})
buttonElement.addEventListener('click' , (event) => {
})
//Двойной клик лкм
buttonElement.addEventListener('dblclick' , (event) => {
})
//При нажатии на пкм
buttonElement.addEventListener('contextmenu' , (event) => {
})

//2. pointerevents
// Pointer events — объединяют мышь, касание и стилус
// event.pointerType -> "mouse" | "touch" | "pen"
// event.isPrimary, event.pointerId, event.pressure, координаты clientX/clientY

buttonElement.addEventListener('pointerover', (event) => {
    console.log('pointerover — указатель над элементом')
    console.log('Тип указателя:', event.pointerType)
    console.log('isPrimary:', event.isPrimary)
    console.log('Элемент:', event.target)
})

buttonElement.addEventListener('pointerenter', (event) => {
    console.log('pointerenter — указатель вошёл в элемент (не всплывает)')
    console.log('Тип указателя:', event.pointerType)
    console.log('Элемент:', event.target)
})

buttonElement.addEventListener('pointermove', (event) => {
    console.log('pointermove — указатель движется над элементом')
    console.log('Координаты:', event.clientX, event.clientY)
    console.log('Давление:', event.pressure)
})

buttonElement.addEventListener('pointerdown', (event) => {
    console.log('pointerdown — нажатие (mouse/touch/pen)')
    console.log('pointerId:', event.pointerId, 'pointerType:', event.pointerType)
    // Захват указателя — полезно при перетаскивании, чтобы получать события вне элемента
    try {
        event.target.setPointerCapture(event.pointerId)
        console.log('setPointerCapture успешно')
    } catch (e) {
        console.log('Не удалось захватить указатель', e)
    }
})

buttonElement.addEventListener('pointerup', (event) => {
    console.log('pointerup — отпускание')
    try {
        event.target.releasePointerCapture(event.pointerId)
        console.log('releasePointerCapture успешно')
    } catch (e) {
        console.log('Не удалось отпустить захват указателя', e)
    }
})

buttonElement.addEventListener('pointercancel', (event) => {
    console.log('pointercancel — система отменяет указатель (например, ОС прервала)')
    console.log('pointerId:', event.pointerId, 'pointerType:', event.pointerType)
})

buttonElement.addEventListener('pointerout', (event) => {
    console.log('pointerout — указатель вышел за пределы элемента (всплывает)')
    console.log('relatedTarget:', event.relatedTarget)
})

buttonElement.addEventListener('pointerleave', (event) => {
    console.log('pointerleave — указатель покинул элемент (не всплывает)')
    console.log('relatedTarget:', event.relatedTarget)
})

buttonElement.addEventListener('gotpointercapture', (event) => {
    console.log('gotpointercapture — элемент получил захват указателя', event.pointerId)
})

buttonElement.addEventListener('lostpointercapture', (event) => {
    console.log('lostpointercapture — элемент потерял захват указателя', event.pointerId)
})