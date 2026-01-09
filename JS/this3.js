let ladder = {
  step: 0,
  up() {
    this.step++;
    return this
  },
  down() {
    this.step--;
    return this
  },
  showStep: function() { // показывает текущую ступеньку
    alert( this.step );
    return this
  }
};
//чтобы этот код заработал , к каждой из функции обьектa нужно прописать return this,тоесть возвращать обьект  из каждого вызова
ladder.up()
.up()
.down()
.showStep()
.down()
.showStep()

