
button=document.querySelector(".welcome-area button")
window.onload=()=>button.click()
wel=document.querySelector(".welcome-area .overlay")
dots=document.querySelectorAll(".welcome-area .dots li")
col=document.querySelectorAll(".bg-col div")
verf=document.querySelector(".verify")
correct=document.querySelectorAll(".verify i")
pas=document.querySelector(".sign-area .container .password input")
form=document.querySelector("form")
submitB=document.querySelector('.sign-area .container form input[type="submit"]')

button.addEventListener("mouseover",function(){
    wel.classList.add("add-shadow");
})
button.addEventListener("mouseleave",function(){
    wel.classList.remove("add-shadow");
})
let i=0
j=0

button.addEventListener("click",function(){
    button.disabled = true;
    setTimeout(()=>button.disabled=false,1000)
    console.log("ddd");
    if(i===4){
        i=0
        col[3].classList.remove("move-right")
        dots[3].classList.remove("active")
    }
    if(i!==0){
        col[i-1].classList.remove("move-right")
        dots[i-1].classList.remove("active")
    }
    col[i].classList.add("move-right")
    dots[i].classList.add("active")
    i++;
    console.log(i);
})
let lengthVerf=false
let numberVerf=false
pas.addEventListener("focus",()=>{
    verf.style.display="block"
})
pas.addEventListener("input",()=>{
    numberVerf=false;
    if(pas.value.length>=8){
        correct[0].style.display="inline"
        correct[0].parentElement.style.color="black"
        lengthVerf=true
    }
    else{
        correct[0].style.display="none"
        lengthVerf=false
    }
    for(let i=0;i<pas.value.length;i++){
        if(!isNaN(Number.parseInt(pas.value[i]))){
            numberVerf=true
        }
    }
    if(numberVerf===true){
        correct[1].style.display="inline"
        correct[1].parentElement.style.color="black"
    }
    else{
        correct[1].style.display="none"
    }
})
pas.addEventListener("blur",()=>{
})
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(numberVerf && lengthVerf){
        location.href="dashboard.html"
        console.log("yes");
    }
    else{
        pas.focus()
        submitB.disabled=true
        setTimeout(()=>submitB.disabled=false,1000)
        if(lengthVerf===false){
            correct[0].parentElement.style.color="red"
        }
        if(numberVerf===false){
            correct[1].parentElement.style.color="red"
        }

    }
})
