let div = document.querySelector(`div`)

let black= ()=>{
    div.style.background =`black`
}

let red= ()=>{
    div.style.background =`red`
}
let num = document.querySelector('.num')

let ssd = () => {
    let a = Math.random() * 100
    num.textContent = Math.round(a)
}