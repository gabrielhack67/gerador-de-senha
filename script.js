const slider = document.getElementById("slider")
const valor = document.getElementById("valor")
const generate = document.getElementById("generate")
const password = document.getElementById("password")
const copy = document.getElementById("copy")
const bar = document.getElementById("bar")
const strength = document.getElementById("strength")
const history = document.getElementById("history")
const themeToggle = document.getElementById("themeToggle")

const charset="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*"

valor.innerHTML=slider.value

slider.oninput=()=>{
valor.innerHTML=slider.value
}

generate.onclick=()=>{

let tamanho=slider.value
let pass=""

password.value="Gerando..."

let interval=setInterval(()=>{

pass=""

for(let i=0;i<tamanho;i++){

pass+=charset.charAt(Math.floor(Math.random()*charset.length))

}

password.value=pass

},50)

setTimeout(()=>{

clearInterval(interval)

password.value=pass

checkStrength(pass)

addHistory(pass)

},700)

}

function checkStrength(pass){

let score=0

if(pass.length>=8) score+=25
if(/[A-Z]/.test(pass)) score+=25
if(/[0-9]/.test(pass)) score+=25
if(/[!@#$%&*]/.test(pass)) score+=25

bar.style.width=score+"%"

strength.innerHTML="Segurança: "+score+"%"

if(score<=25) bar.style.background="red"
else if(score<=50) bar.style.background="orange"
else if(score<=75) bar.style.background="yellow"
else bar.style.background="green"

}

copy.onclick=()=>{

navigator.clipboard.writeText(password.value)

copy.innerHTML="✔"

setTimeout(()=>{

copy.innerHTML='<i class="fa-solid fa-copy"></i>'

},1500)

}

function addHistory(pass){

let li=document.createElement("li")

li.textContent=pass

history.prepend(li)

}

themeToggle.onclick=()=>{

document.body.classList.toggle("dark")
document.body.classList.toggle("light")

}