const nums = document.querySelectorAll(".num")
const display = document.querySelector(".display")
const signs = document.querySelectorAll(".sign")
const equal = document.querySelector(".equal")
const dot = document.querySelector(".dot")
const del = document.querySelector(".r")
const clear = document.querySelector(".c")


clear.addEventListener("click", ()=>{
    display.value = ""
})


del.addEventListener("click", ()=>{
    if(display.value != ""){
        let arr = display.value.split("")
        arr.pop()
        display.value = ""
        
        arr.forEach(el => {display.value += el})
    }
})


nums.forEach(num => {
    num.addEventListener("click", (e)=>{
        display.value += e.target.textContent
    })
})


dot.addEventListener("click", ()=>{
    if(display.value == ""){
        display.value = "0."
    }else{display.value += dot.textContent}
})


signs.forEach(sign => {
    sign.addEventListener("click", (e)=>{
        if(e.target.textContent != "-" && display.value == ""){
            display.value = display.value
        }else if(display.value == "-"){
            display.value = display.value
        }else if(display.value[display.value.length - 1] == "+" || display.value[display.value.length - 1] == "-" || display.value[display.value.length - 1] == "✕" || display.value[display.value.length - 1] == "÷"){
            let arr = display.value.split("")
            arr.pop()
            arr.push(`${e.target.textContent}`)
            display.value = ""

            arr.forEach(el => {display.value += el})
        }else{display.value += e.target.textContent}
    })
})



equal.addEventListener("click", ()=>{
    if(display.value != ""){
        display.value = eval(display.value.replaceAll("✕", "*").replaceAll("÷", "/"))
    }
})