/* крч как рандом подключать, крч надо ввести, Math.floor(), но прикол в том что он дробное пишет, чтобы округлить
до меньшего целого нужно использовать Math.floor(), вот так Math.floor(Math.floor()), но чтобы еще увеличить предел допустим
от 1 до 100 нужно Math.floor(Math.floor()* 100), например*/
let ManName = prompt("Введите ваше имя")
let GirlName = prompt("Введите ваше имя")
let random = Math.floor(Math.floor()* 100)
console.log(`Итак совместимость имени ${ManName} и имени ${GirlName} = ${random}`)
