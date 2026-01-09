class DragAndDrop  {
    selectors = {
        root: '[data-js-dnd]', //дата атрибут
    }

    stateClasses = {
        isDragging: 'is-dragging' , //состояние элемента и предотвращение добавления магических строк
    }

    initialState = { //Хрнаит начальное знаечние различных состояние
        offsetX : null , 
        offsetY : null , 
        isDragging: false , 
        currentDraggingElement: null,
    }

    constructor() {
        this.state = {...this.initialState}
        this.bindEvents()
    }
    onPointerDown(event) {
        const isDraggable = event.target.mathes(this.selectors.root) //проверка на соотвествием селектору

        if(!isDraggable) {
            return
        }

        event.target.classList.add(this.stateClasses.isDragging)
        const {left , top}  = event.target.getBoundingClientRect()
        this.state = { //Узнаем координаты левого верхнего угла(начальной точки)
            offsetX: event.x - left,
            offsetY: event.y - top,
            isDragging: true, 
            currentDraggingElement: target,
        }
    }
    onPointerMove(event) {
        if(!this.state.isDragging) {
            return  
        }

        const x = event.pageX - this.state?.offsetX
        const y = event.pageY - this.state?.offsetY

        this.state.currentDraggingElement.style.left = `${x}px`
        this.state.currentDraggingElement.style.top = `${y}px`
    }
    onPointerUp() {
        if(!this.state.isDragging) {
            return
        }

        this.state.currentDraggingElement.classList.remove(this.stateClasses.isDragging)
        this.state = {...this.initialState }
    }

    bindEvents() {
        document.addEventListener('pointerdown' , (event) => this.onPointerDown(event))
                document.addEventListener('pointermove' , (event) => {this.onPointerMove(event)})
                        document.addEventListener('pointerup' , (event) => {this.onPointerUp(event)})

    }
}

new DragAndDrop()