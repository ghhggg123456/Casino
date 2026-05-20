/*
ДАЛЬШЕ БОГА НЕТ
*/

"use strict";
//let a = "бхххххххх"
//alert(`it was so ${a}`)

//let a = 0.1, b = 0.2
//alert(a+b)
//let n = prompt(a+b)

//document.write(`a ${a+b} b = ${n}`)

//confirm("Товарищ?")

function generate() {
    let n = Math.floor(Math.random()* (10-1) + 1);
    if (n===7) {
        console.log("победа (n===7)")
        money+=10
    } else {
        console.log(`проигрыш (n===${n})`)
        money-=1
    }
    if (money < 0) {
        page.style.background = "linear-gradient(red, black)"
    } else if (money < 10) {
        page.style.background = "linear-gradient(yellow, black)"
    } else {
        page.style.background = "linear-gradient(green, black)"
    }
    value.textContent=money
    console.log(`Деньги - ${money}$`)
}

let page = document.querySelector('body')
let button = document.querySelector('button');
let value = document.querySelector('span');
let money = 0

button.addEventListener('click', generate);