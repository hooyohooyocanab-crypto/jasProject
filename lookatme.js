const counter = document.querySelector("#counter")
const btnIncrm = document.querySelector("#btnIncrm")
const btnDec = document.querySelector("#btnDecr")
const btnRese = document.querySelector("#btnReset")

const icon10 = document.querySelector("#icon10")
const icon30 = document.querySelector("#icon30")
const icon40 = document.querySelector("#icon40")
const icon50 = document.querySelector("#icon50")
const icon60 = document.querySelector("#icon60")
const icon70 = document.querySelector("#icon70")
const icon80 = document.querySelector("#icon80")
const icon90 = document.querySelector("#icon100")
const icon100 = document.querySelector("#icon100")
const icon20 = document.querySelector("#icon20")

let currentValue = 0

btnIncrm.addEventListener("click", ()=> {
    currentValue++
    counter.innerHTML = currentValue

    icon10.style.display = "none"
    icon20.style.display = "none"
    icon30.style.display = "none"
    icon40.style.display = "none"
    icon50.style.display = "none"
    icon60.style.display = "none"
    icon70.style.display = "none"
    icon80.style.display = "none"
    icon90.style.display = "none"
    icon100.style.display = "none"

    if(currentValue === 10){
        counter.style.color = "red"
        icon10.style.display = "block"
    }
    else if(currentValue === 20){
        counter.style.color = "red"
        icon20.style.display = "block"
    }
    else if(currentValue === 30){
        counter.style.color = "red"
        icon30.style.display = "block"
    }
    else if(currentValue === 40){
        counter.style.color = "red"
        icon40.style.display = "block"
    }
     else if(currentValue === 50){
        counter.style.color = "red"
        icon50.style.display = "block"
    }
     else if(currentValue === 60){
        counter.style.color = "red"
        icon60.style.display = "block"
    }
     else if(currentValue === 70){
        counter.style.color = "red"
        icon70.style.display = "block"
    }
     else if(currentValue === 80){
        counter.style.color = "red"
        icon80.style.display = "block"
    }
     else if(currentValue === 90){
        counter.style.color = "red"
        icon90.style.display = "block"
    }
    else if(currentValue === 100){
        counter.style.color = "red"
        icon100.style.display = "block"
    }
    else{
        counter.style.color = "black"
    }
})
// qeebta decemalka

btnDec.addEventListener("click", ()=> {
    if(currentValue > 0){
        currentValue--
        counter.innerHTML = currentValue
    }

    icon10.style.display = "none"
    icon20.style.display = "none"
    icon30.style.display = "none"
    icon40.style.display = "none"
    icon50.style.display = "none"
    icon60.style.display = "none"
    icon70.style.display = "none"
    icon80.style.display = "none"
    icon90.style.display = "none"
    icon100.style.display = "none"


     if(currentValue === 10){
        counter.style.color = "red"
        icon10.style.display = "block"
    }
    else if(currentValue === 20){
        counter.style.color = "red"
        icon20.style.display = "block"
    }
    else if(currentValue === 30){
        counter.style.color = "red"
        icon30.style.display = "block"
    }
    else if(currentValue === 40){
        counter.style.color = "red"
        icon40.style.display = "block"
    }
     else if(currentValue === 50){
        counter.style.color = "red"
        icon50.style.display = "block"
    }
     else if(currentValue === 60){
        counter.style.color = "red"
        icon60.style.display = "block"
    }
     else if(currentValue === 70){
        counter.style.color = "red"
        icon70.style.display = "block"
    }
     else if(currentValue === 80){
        counter.style.color = "red"
        icon80.style.display = "block"
    }
     else if(currentValue === 90){
        counter.style.color = "red"
        icon90.style.display = "block"
    }
    else if(currentValue === 100){
        counter.style.color = "red"
        icon100.style.display = "block"
    }
    else{
        counter.style.color = "black"
    }
})

   

btnRese.addEventListener("click", ()=> {
    currentValue = 0
    counter.innerHTML = currentValue
    counter.style.color = "black"

    icon10.style.display = "none"
    icon20.style.display = "none"
    icon30.style.display = "none"
    icon40.style.display = "none"
    icon50.style.display = "none"
    icon60.style.display = "none"
    icon70.style.display = "none"
    icon80.style.display = "none"
    icon90.style.display = "none"
    icon100.style.display = "none"


   
})