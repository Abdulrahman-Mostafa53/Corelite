let crButton=document.querySelectorAll(".main>div:nth-child(6) .main-bt button,.main.repo>div:first-child i");
let caButton = document.querySelector(".main>div:nth-child(7) .main-bt button")
let caButton1=document.querySelector(".main.appointments>div>div>i")
let popUpRe=document.querySelector(".pop-up:first-of-type")
let popUpAp=document.querySelector(".pop-up:nth-child(2)")
let popUpDe=document.querySelector(".pop-up:nth-child(3)")
let popUpEd=document.querySelector(".pop-up:nth-child(4)")
let popUpReForm=document.querySelector(".pop-up:nth-child(1) form")
let popUpApForm=document.querySelector(".pop-up:nth-child(2) form")
let popUpEdForm=document.querySelector(".pop-up:nth-child(4) form")
let overlay=document.querySelector(".overlay")
let searched;
let searched2;
let searchInput=document.querySelectorAll("input[type=\"search\"]")
let cmButtonRe=document.querySelector(".pop-up .main-bt button")
let cmButtonAp=document.querySelector(".pop-up:nth-child(2) .main-bt .button")
let dsInput=document.querySelector('.pop-up input[type="text"]')
let timeInput=document.querySelector('.pop-up input[type="time"]')
let dateInput=document.querySelector('.pop-up input[type="date"]')
let selectInput=document.querySelector('.pop-up select')
let appoPart=document.querySelector(".main>div:nth-child(7) .appo")
let head=document.querySelectorAll(".main>div:nth-child(7) .appo .head")
let options=document.querySelector(".main>div:nth-child(7) .appo .options")
let appointmentsSection=document.querySelector(".main.appointments")
let nameInputAp=popUpApForm.children[0].children[1]
let idInputAp=popUpApForm.children[1].children[1]
let dateInputAp=popUpApForm.children[2].children[1]
let ageInputAp=popUpApForm.children[3].children[1]
let genderInputAp=popUpApForm.children[4].children[1]
let nameInputEd=popUpEdForm.children[0].children[1]
let idInputEd=popUpEdForm.children[1].children[1]
let dateInputEd=popUpEdForm.children[2].children[1]
let ageInputEd=popUpEdForm.children[3].children[1]
let genderInputEd=popUpEdForm.children[4].children[1]
let navB=document.querySelectorAll(".nav .image i")
let reportSectionRC=document.querySelector(".main.repo .reports")
let reportSectionR=document.querySelector(".main.repo .report")
let root = document.querySelector(":root")
let themeSelect=document.querySelector(".main.settings .setting:nth-child(2) div div:nth-child(2) select")
let leftArrow=document.querySelector(".main>div:nth-child(10)>i:first-of-type")
let rigthArrow=document.querySelector(".main>div:nth-child(10)>i:last-of-type")
let doctorCont=document.querySelector(".main>div:nth-child(10) .doctor")
let doctors=document.querySelector(".doctors")
let notify=document.querySelector(".main>div:nth-child(7) .note")
let deleteCancel=document.querySelector(".pop-up:nth-child(3) .main-bt button:nth-child(1)")
let deleteConfirm=document.querySelector(".pop-up:nth-child(3) button:nth-child(2)")
let editCancel=document.querySelector(".pop-up:nth-child(4) .main-bt button:nth-child(1)")
let editConfirm=document.querySelector(".pop-up:nth-child(4) .main-bt submit")
let eye=document.querySelectorAll(".main.settings .setting:nth-child(3) i")
let nav=document.querySelectorAll(".nav.origin li")
let navAlter=document.querySelectorAll(".nav.alternate li")
let template=document.querySelector(".template")
let logo=document.querySelector(".nav .image img")
let scheme=document.querySelectorAll(".main.settings .setting:nth-child(2) li")
let check=true
let move=0
let rowsNum=68
let activeSec=template.children[3]
let mainHeader=document.querySelector(".header")
let docsWidth=parseInt(window.getComputedStyle(doctorCont).width)
let widgets=document.querySelectorAll(".main.dashboard>div")
let step=80+docsWidth;
let cardCont=document.querySelector(".main.main.appointments .cont")
let card=document.querySelector(".main.appointments .card")
reports=document.querySelector(".main>div:nth-child(6) .reports")
report=document.querySelector(".main>div:nth-child(6) .report")
oopsIcon=document.querySelector(".main>div:nth-child(6) div:first-child")
reportSecNot=document.querySelector(".main.repo>div:nth-child(3)")
appoSearch=document.querySelector(".main.dashboard>div:nth-child(7)>div:nth-child(1) input")
dashBoard=document.querySelector(".main.dashboard")
console.log(dashBoard);
function fullNav(){
    for(let i=3;i<template.children.length;i++){
        if(template.children[i].classList[2]===undefined){
            activeSec=template.children[i]
            template.children[i].classList.add("non-active")
        }
        }
    mainHeader.style.display="none"
    template.style.gridTemplateColumns=""
}
oneTime=0
oneTime1=0
if(window.screen.availWidth<768){
    oneTime=1
    navAlter[0].parentElement.parentElement.style.display="flex"
    nav[0].parentElement.parentElement.style.display="none"
    template.style.gridTemplateColumns="var(--nav-alter) 1fr"
}
else{
    oneTime1=1
    navAlter[0].parentElement.parentElement.style.display="none"
    nav[0].parentElement.parentElement.style.display="block"
    template.style.gridTemplateColumns="250px 1fr"
}
window.addEventListener("resize",()=>{
    if(window.screen.availWidth<768){
        if(oneTime===0){
            navAlter[0].parentElement.parentElement.style.display="flex"
            nav[0].parentElement.parentElement.style.display="none"
            template.style.gridTemplateColumns="var(--nav-alter) 1fr"
            oneTime=1
            oneTime1=0
        }
    }
    else{
        if(oneTime1===0){
            navB[0].style.right=""
            navAlter[0].parentElement.parentElement.style.display="none"
            nav[0].parentElement.parentElement.style.display="block"
            template.style.gridTemplateColumns="250px 1fr"
            oneTime=0
            oneTime1=1
            mainHeader.style.display="flex"
            activeSec.classList.remove("non-active")
        }
    }
})
let reportObjects=[]
let groups={
    groupR:{
        group0:[widgets[0],widgets[1],2],
        group0Span: 4,
        group0SpanC: 6,
        group1:[widgets[3],widgets[4],2],
        group1Span: 5,
        group1SpanC: 6,
        group2:[widgets[6],1],
        group2Span: 11,
        group2SpanC:12,
        group3:[widgets[8],widgets[9],2],
        group3Span: 6,
        group3SpanC:4,
        groupRCount:7
    },
    groupL:{
        group4:[widgets[2],1],
        group4Span:4,
        group5:[widgets[5],1],
        group5Span:9,
        group6:[widgets[7],1],
        group6Span:5,
        group7:[widgets[10],1],
        group7Span:6
    }
}
let ds=""
let time=""
let date=""
let cat=""
let icons=["Electric","plumbing","HVAC","Structure","Medical","Elevator"]
let color=["#475ef0","#4cc274","rgb(240, 192, 35)","rgb(235, 52, 46)"]
widgetHide=[1,1,1,1,1,1,1,1,1,1,1]
class Appointmwents{
    static appointments=[]
    static count=Appointmwents.appointments.length
    constructor(date,name,id,age,gender){
        Appointmwents.appointments.push(this)
        Appointmwents.count=Appointmwents.appointments.length
        this.setNewData(date,name,id,age,gender)
    }
    setNewData(date,name,id,age,gender){
        this.date=date
        this.name=name
        this.id=id
        this.age=age
        this.gender=gender==="0"?"Male":"Female"
        window.localStorage.setItem("appointments",JSON.stringify(Appointmwents.appointments))
        this.colc=[Appointmwents.count,this.date,this.id,this.name,this.age,this.gender]
        notify.style.display="none"
        appointmentsSection.children[2].style.display="none"
        appoPart.style.cssText=`display:grid;grid-template-rows: repeat(${Appointmwents.count+1},64px); grid-template-columns: repeat(7,minmax(120px,auto));align-content:flex-start;justify-content: stretch;`
        for(let i=0;i<head.length;i++){
            head[i].style.display="flex"
        }
        this.createApp()
    }
    createApp(){
        let number=document.createElement("div")
        number.innerHTML=Appointmwents.count
        let name=document.createElement("div")
        name.innerHTML=this.name
        let id=document.createElement("div")
        id.innerHTML=this.id
        let age=document.createElement("div")
        age.innerHTML=this.age
        let gender=document.createElement("div")
        gender.innerHTML=this.gender
        let date=document.createElement("div")
        date.innerHTML=this.date
        let optionsclone=options.cloneNode(true)
        optionsclone.style.display="flex"
        optionsclone.setAttribute("number",Appointmwents.count)
        optionsclone.setAttribute("id",this.name)
        appoPart.append(number)
        appoPart.append(date)
        appoPart.append(id)
        appoPart.append(name)
        appoPart.append(age)
        appoPart.append(gender)
        appoPart.append(optionsclone)
        let cardClone=card.cloneNode(true)
        for(let i=0;i<cardClone.children.length-1;i++){
            cardClone.children[i].children[1].innerHTML=this.colc[i]
        }
        cardClone.children[6].setAttribute("number",Appointmwents.count)
        cardClone.children[6].setAttribute("id",`${this.name}1`)
        cardClone.style.display="block"
        cardCont.append(cardClone)
    }
    static removeApp(number){
        let appointment=Appointmwents.appointments[number-1]
        let currentOption=document.querySelector(`.options[number="${number}"]`)
        for(let i=0;i<7;i++){
            let pvOption=currentOption.previousElementSibling
            appoPart.removeChild(currentOption)
            currentOption=pvOption
        }
        let cardClone=cardCont.children[number-1]
        cardCont.removeChild(cardClone)
        Appointmwents.appointments.splice(number-1,1)
        window.localStorage.setItem("appointments",JSON.stringify(Appointmwents.appointments))
        Appointmwents.count=Appointmwents.appointments.length
        appoPart.style.gridTemplateRows=`repeat(${Appointmwents.count+1},64px)`
        for(let i=number-1;i<Appointmwents.appointments.length;i++){
            let current=document.querySelector(`.options[number="${i+2}"]`)
            cardCont.children[i].children[0].children[1].innerHTML=number
            cardCont.children[i].children[6].setAttribute("number",number)
            current.setAttribute("number",number)
            for(let i=0;i<6;i++){
                current=current.previousElementSibling
            }
            current.innerHTML=number
            number=number+1
        }
        if(Appointmwents.appointments.length===0){
            notify.style.display="flex"
            for(let i=0;i<head.length;i++){
                head[i].style.display="none"
            }
            appointmentsSection.children[2].style.display="block"
            appoPart.style.cssText=`display:flex;grid-template-rows: intial;grid-template-columns: intial;align-content:center;justify-content: center;`
        }
    }
    static editApp(number,date,name,id,age,gender){
        gender=gender==="0"?"Male":"Female"
        let data=[gender,age,name,id,date]
        appointment=Appointmwents.appointments[number-1]
        appointment.date=date
        appointment.name=name
        appointment.id=id
        appointment.age=age
        appointment.gender=gender
        window.localStorage.setItem("appointments",JSON.stringify(Appointmwents.appointments))
        let currentOption=document.querySelector(`.options[number="${number}"]`).previousElementSibling
        let cardClone=cardCont.children[number-1]
        cardClone.children[6].setAttribute("id",`${appointment.name}1`)
        let current=document.querySelector(`.options[number="${number}"]`)
        current.setAttribute("id",`${appointment.name}`)
        for(let i=0;i<data.length;i++){
            cardClone.children[i+1].children[1].innerHTML=data[(data.length-1)-i]
            currentOption.innerHTML=data[i]
            currentOption=currentOption.previousElementSibling    
        }
    }
}
function changeTheme(value){
    if(value==1){
        themeSelect.children[0].removeAttribute("selected")
        themeSelect.children[1].setAttribute("selected","")
        root.style.setProperty("--main-text","#e0e0e0")
        root.style.setProperty("--sec-text","#dbdbdb")
        root.style.setProperty("--main-bt","#1c2036")
        root.style.setProperty("--main-bg","#181a24")
        root.style.setProperty("--nav","#1d1f28")
        root.style.setProperty("--widgets","#1e2029")
        root.style.setProperty("--head","#222533")
        root.style.setProperty("--shadow","rgba(15, 15, 15, 0.5)")
        root.style.setProperty("--search","#798495")
        root.style.setProperty("--li-hover","#17181d")
        root.style.setProperty("--strokes","#11121a")
        root.style.setProperty("--select","#2d22c9")
        root.style.setProperty("--h2-bg1","rgb(44, 47, 56)")
        root.style.setProperty("--h2-bg2","rgb(42, 51, 61)")
        root.style.setProperty("--green-button","rgb(47, 168, 57)")
        root.style.setProperty("--shadow-nav","rgba(15, 15, 15, 0.5)")
        root.style.setProperty("--overlay","rgba(15, 13, 32, 0.616)")
        logo.src="imgs/Logodark.png"
    }
    else{
        themeSelect.children[0].setAttribute("selected","")
        themeSelect.children[1].removeAttribute("selected")
        root.style.setProperty("--main-text","#2b2b2b")
        root.style.setProperty("--sec-text","#383838")
        root.style.setProperty("--main-bt","#f3f5fd")
        root.style.setProperty("--main-bg","white")
        root.style.setProperty("--nav","#eeeeee")
        root.style.setProperty("--widgets","white")
        root.style.setProperty("--head","white")
        root.style.setProperty("--shadow","rgba(36, 36, 36, 0.315)")
        root.style.setProperty("--search","white")
        root.style.setProperty("--li-hover","#e2e4ee")
        root.style.setProperty("--strokes","rgb(168, 168, 168)")
        root.style.setProperty("--select","rgb(210, 237, 238)")
        root.style.setProperty("--h2-bg1","rgb(247, 254, 255)")
        root.style.setProperty("--h2-bg2","rgb(247, 254, 255)")
        root.style.setProperty("--green-button","rgb(45, 202, 111)")
        root.style.setProperty("--shadow-nav"," rgba(65, 65, 65, 0.13)")
        root.style.setProperty("--overlay","rgba(49, 47, 66, 0.555)")
        logo.src="imgs/Logo.png"
    }
}
if(window.localStorage.theme){
    changeTheme(window.localStorage.theme)
}
if(window.localStorage.colorScheme){
    root.style.setProperty("--main-color",color[+window.localStorage.colorScheme])
}
document.body.append(overlay)
crButton.forEach((ele)=>{
    ele.addEventListener("click",()=>{
        popUpRe.style.display="flex"
        overlay.style.display="block"
    })
})
function createReport(ds,time,date,cat){
    r=report.cloneNode(true);
    r2=reportSectionR.cloneNode(true)
    r.children[1].children[0].textContent=ds
    r.children[1].children[1].textContent=`${date} at ${time}`
    r.children[0].children[0].setAttribute("src",`imgs/${icons[parseInt(cat)]}.png`)
    r.style.display="flex"
    r2.children[0].children[0].setAttribute("src",`imgs/${icons[parseInt(cat)]}.png`)
    r2.children[1].children[0].textContent=ds
    r2.children[1].children[1].textContent=`${date} at ${time}`
    r2.style.display="flex"
    reports.append(r)
    reportSectionRC.append(r2)
    r2.setAttribute("number",reportSectionRC.children.length)
    r.setAttribute("number",reportSectionRC.children.length)
}
if(window.localStorage.reportObjs){
    ar=JSON.parse(window.localStorage.reportObjs)
    reportObjects=ar
    for(let i=0;i<ar.length;i++){
        createReport(ar[i].desc,ar[i].time,ar[i].date,ar[i].categoryimage)
        if(reportObjects.length>=1){
            oopsIcon.style.display="none"
            reportSecNot.style.display="none"
        }
    }
}
popUpReForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    ds=dsInput.value
    time=timeInput.value
    date=dateInput.value
    cat=selectInput.value
    createReport(ds,time,date,cat)
    reportObjects.push(
        {"desc":ds,"time":time,"date":date,"categoryimage":cat}
    )
    window.localStorage.setItem("reportObjs",JSON.stringify(reportObjects))
    popUpRe.style.display="none"
    overlay.style.display="none";
    if(reportObjects.length===1){
        oopsIcon.style.display="none"
        reportSecNot.style.display="none"
    }
})
document.addEventListener("click",(e)=>{
    element=e.target
    if(element.classList[0]==="checked"){
        reportSectionRC.removeChild(reportSectionRC.children[+element.parentElement.getAttribute("number")-1])
        reports.removeChild(reports.children[+element.parentElement.getAttribute("number")])
        reportObjects.splice(+element.parentElement.getAttribute("number")-1,1)
        window.localStorage.setItem("reportObjs",JSON.stringify(reportObjects))
        if(reportObjects.length===0){
            reportSecNot.style.display="block"
            oopsIcon.style.display="block"
        }
        for(let i=0;i<reportObjects.length;i++){
            reportSectionRC.children[i].setAttribute("number",i+1)
            reports.children[i+1].setAttribute("number",i+1)
        }
    }
})
caButton.addEventListener("click",()=>{
    popUpAp.style.display="flex"
    overlay.style.display="block"
})
caButton1.addEventListener("click",()=>{
    popUpAp.style.display="flex"
    overlay.style.display="block"
})
if(window.localStorage.appointments){
    ar=JSON.parse(window.localStorage.appointments)
    console.log("lol");
    for(let i=0;i<ar.length;i++){
        console.log(ar[i].gender);
        a=new Appointmwents(ar[i].date,ar[i].name,ar[i].id,ar[i].age,ar[i].gender==="Male"?"0":"1")
    }
}
popUpApForm.addEventListener("submit",(event)=>{
    event.preventDefault()
    popUpAp.style.display="none"
    overlay.style.display="none"
    appointment=new Appointmwents(dateInputAp.value,nameInputAp.value,idInputAp.value,ageInputAp.value,genderInputAp.value)
})
document.addEventListener("click",(event)=>{
    if(event.target.getAttribute("class")==="fa-solid fa-trash"){
        overlay.style.display="block"
        popUpDe.style.display="flex"
        options=document.querySelector(`.options[number="${event.target.parentElement.getAttribute("number")}"]`)
    }
    else if(event.target.className==="fa-solid fa-pencil"){
        overlay.style.display="block"
        popUpEd.style.display="flex"
        options=document.querySelector(`.options[number="${event.target.parentElement.getAttribute("number")}"]`)
        appointment=Appointmwents.appointments[+options.getAttribute("number")-1]
        nameInputEd.value=appointment.name
        idInputEd.value=appointment.id
        if(appointment.gender==="Male"){
            genderInputEd.children[0].setAttribute("selected","")
            genderInputEd.children[1].removeAttribute("selceted")
        }
        else if(appointment.gender==="Female"){
            genderInputEd.children[0].removeAttribute("selected")
            genderInputEd.children[1].setAttribute("selected","")
        }
        ageInputEd.value=appointment.age
        dateInputEd.value=appointment.date
    }
})
deleteCancel.addEventListener("click",()=>{
    overlay.style.display="none"
    popUpDe.style.display="none"
})
deleteConfirm.addEventListener("click",()=>{
    overlay.style.display="none"
    popUpDe.style.display="none"
    Appointmwents.removeApp(+options.getAttribute("number"))
})
editCancel.addEventListener("click",()=>{
    overlay.style.display="none"
    popUpEd.style.display="none"
})
popUpEdForm.addEventListener("submit",(event)=>{
    event.preventDefault()
    overlay.style.display="none"
    popUpEd.style.display="none"
    Appointmwents.editApp(+options.getAttribute("number"),dateInputEd.value,nameInputEd.value,idInputEd.value,ageInputEd.value,genderInputEd.value)
})
leftArrow.addEventListener("click",()=>{
    if(move<step*2){
        move+=step
        doctors.style.cssText=`transform: translate(calc(50% + ${move}px),-50%);`
    }
})
rigthArrow.addEventListener("click",()=>{
    if(move>-step*2){
    move-=step
    doctors.style.cssText=`transform: translate(calc(50% + ${move}px),-50%);`
    }
})
let styles=[]
console.log(rowsNum);
eye.forEach((ele,i)=>{
    let clicked=false //FOR EACH EYE WE APPLY A FUNCTION AND IN EACH FUNCTION THERE IS A SEPARATED VAR CLICKED AND AN EVENT LISTNEER
    ele.addEventListener("click",()=>{
        s=window.getComputedStyle(widgets[i]).gridRow
        function moveUp(direc,widgetGroup){
            styles=[]
            skipped=false
            l= +widgetGroup
            end=direc==="R"?4:8
            for(let index=widgetGroup+1;index<end;index++){
                g=groups[`group${direc}`][`group${index}`]
                em=groups[`group${direc}`][`group${l}`]
                if(em[em.length-1]==0){
                        for(let j=0;j<g.length-1;j++){
                            g[j].style.gridRowStart=+window.getComputedStyle(groups[`group${direc}`][`group${l}`][0]).gridRowStart
                        }
                        if(g[g.length-1]>0){
                            if(skipped){
                                l+=2
                                skipped=false
                            }
                            else{
                                l++
                            }
                        }
                        else{
                            skipped=true
                            continue
                        }
                }
                else{
                        for(let j=0;j<g.length-1;j++){
                            g[j].style.gridRowStart=Number.parseInt(window.getComputedStyle(groups[`group${direc}`][`group${l}`][0]).gridRowStart)+groups[`group${direc}`][`group${l}Span`]
                        }
                        if(g[g.length-1]>0){
                            if(skipped){
                                l+=2
                                skipped=false
                            }
                            else{
                                l++
                            }
                        }
                        else{
                            skipped=true
                            continue
                        }
                    }
            }
        }
        widgetGroup=+widgets[i].getAttribute("group")
        widgetIndex=+widgets[i].getAttribute("index")
        if(clicked){
            rowsNum+= +s[s.length-1]
            console.log(rowsNum);
            if(window.screen.availWidth<=1100){
                dashBoard.style.gridTemplateRows=`repeat(${rowsNum},28px)`
            }
            widgetHide[i]=1
            localStorage.setItem("widgetHide",widgetHide)
            ele.classList.add("fa-eye")
            ele.classList.remove("fa-eye-slash")

                rowStart=0
                if(groups["groupR"][`group${widgetGroup}`]!=undefined){
                    g=groups["groupR"][`group${widgetGroup}`]
                    g[g.length-1]+=1
                    groups["groupR"]["groupRCount"]+=1
                    if(groups["groupR"]["groupRCount"]==1){
                        for(let i=4;i<8;i++){
                            e=groups["groupL"][`group${i}`][0]
                            e.style.cssText+="grid-column:13/span 6"
                        }
                    }
                    if(g[g.length-1]==2){
                        g1Span=+groups["groupR"][`group${widgetGroup}SpanC`]
                        rowStart=Number.parseInt(window.getComputedStyle(groups[`groupR`][`group${widgetGroup}`][+!widgetIndex]).gridRowStart)
                        if(window.screen.availWidth>1100){
                        g[0].style.gridColumn=`1/span ${g1Span}`
                        g[1].style.gridColumn=`${g1Span+1}/span ${12-g1Span}`
                        }
                    }
                    else{
                        for(let j=widgetGroup-1;j>-1;j--){
                            gr=groups["groupR"][`group${j}`]
                                if(gr[gr.length-1]>0){
                                    rowStart=Number.parseInt(window.getComputedStyle(gr[0]).gridRowStart)+groups[`groupR`][`group${j}Span`]
                                    break
                                }
                                else{
                                    continue
                                }
                        }
                        widgets[i].style.gridColumn="1/span 12"
                    }
                    widgets[i].classList.remove("non-active")
                        widgets[i].style.gridRowStart=rowStart
                        moveUp("R",widgetGroup)
                }
                else{
                    g=groups["groupL"][`group${widgetGroup}`]
                    g[g.length-1]+=1
                    for(let j=widgetGroup-1;j>3;j--){
                        gr=groups["groupL"][`group${j}`]
                            if(gr[gr.length-1]>0){
                                rowStart=Number.parseInt(window.getComputedStyle(gr[0]).gridRowStart)+groups[`groupL`][`group${j}Span`]
                                break
                            }
                            else{
                                continue
                            }
                    }

                    widgets[i].classList.remove("non-active")
                    widgets[i].style.gridColumn="13/span 6"
                    widgets[i].style.gridRowStart=rowStart
                    moveUp("L",widgetGroup)  
                }
                
            
            clicked=false
        }
        else{
            rowsNum-= +s[s.length-1]
            console.log(rowsNum);
            if(window.screen.availWidth<=1100){
                dashBoard.style.gridTemplateRows=`repeat(${rowsNum},28px)`
            }
            widgetHide[i]=0
            localStorage.setItem("widgetHide",widgetHide)
            ele.classList.add("fa-eye-slash")
            ele.classList.remove("fa-eye")
            clicked=true

                if(widgetGroup==0|| widgetGroup==1 ||widgetGroup==2||widgetGroup==3){
                    gr=groups["groupR"][`group${widgetGroup}`]
                    gr[gr.length-1]-=1
                    groups["groupR"]["groupRCount"]-=1;
                    widgets[i].classList.add("non-active")
                    if(gr[gr.length-1]>0){
                        gr[+!widgetIndex].style.cssText+=`grid-column: 1/span 12;`;
                        
                    }
                    else{
                        if(groups["groupR"]["groupRCount"]==0){
                            for(let i=4;i<8;i++){
                                e=groups["groupL"][`group${i}`][0]
                                e.style.cssText+="grid-column:1/span 18"
                            }
                        }
                        else{
                            moveUp("R",widgetGroup)
                        }
                    }
                }
                else{
                    gr=groups["groupL"][`group${widgetGroup}`]
                    gr[gr.length-1]-=1
                    widgets[i].classList.add("non-active")
                    moveUp("L",widgetGroup)
                    }
                    
            
        }
        if(window.screen.availWidth<=1100){
            for(let i=0;i<widgets.length;i++){
                widgets[i].style.cssText=""
            }
    }
    })
})
trigger=false
trigger2=false
if(window.screen.availWidth<=1100){
    trigger=true
    trigger2=false
}
if(window.screen.availWidth>1100){
    trigger=false
    trigger2=true
}
window.addEventListener("resize",()=>{
    if(window.screen.availWidth<=1100){
        dashBoard.style.gridTemplateRows=`repeat(${window.localStorage.rowsNum},28px)`
        if(trigger===false){
            trigger2=false
            for(let i=0;i<widgets.length;i++){
                widgets[i].style.cssText=""
            }
            trigger=true
            dashBoard.style.gridTemplateRows=`repeat(${rowsNum},28px)`
        }
    }
    if(window.screen.availWidth>1100){
        dashBoard.style.gridTemplateRows=`repeat(28,28px)`
        if(trigger2===false){
            trigger=false
            ar=window.localStorage.widgetHide.split(",")
            for(let i=0;i<ar.length;i++){
                if(ar[i]==0) {
                    eye[i].click()
                    eye[i].click()    
                }
            }
            trigger2=true
        }
    }
})
if(window.localStorage.widgetHide){
    ar=window.localStorage.widgetHide.split(",")
    for(let i=0;i<ar.length;i++){
        if(ar[i]==0) {
            eye[i].click()    
        }
        console.log(rowsNum);
    }
}
nav.forEach((ele,index)=>{
    ele.addEventListener("click",()=>{
        if(window.screen.width>768){
            for(let i=3;i<template.children.length;i++){
                template.children[i].classList.add("non-active")
            }
            template.children[index+3].classList.remove("non-active")
            activeSec=template.children[index+3]
         }
         else{
            for(let i=3;i<template.children.length;i++){
                template.children[i].classList.add("non-active")
            }
            template.children[index+3].classList.remove("non-active")
            activeSec= template.children[index+3];
            navAlter[0].parentElement.parentElement.style.display="flex"
            nav[0].parentElement.parentElement.style.display="none"
            mainHeader.style.display="flex"
            template.style.gridTemplateColumns="var(--nav-alter) 1fr"
         }
    })
})
navAlter.forEach((ele,index)=>{
    ele.addEventListener("click",()=>{
        for(let i=3;i<template.children.length;i++){
            template.children[i].classList.add("non-active")
        }
        activeSec=template.children[index+3]
        template.children[index+3].classList.remove("non-active")
    })
})
themeSelect.addEventListener("change",()=>{
    changeTheme(themeSelect.value)
    window.localStorage.setItem("theme",themeSelect.value)
})
scheme.forEach((ele,index)=>{
    ele.addEventListener("click",()=>{
        root.style.setProperty("--main-color",`${color[index]}`)
        window.localStorage.setItem("colorScheme",index)
    })
})
navB.forEach((ele)=>{
    ele.addEventListener("click",()=>{
        if(ele.parentElement.parentElement.classList[1]==="alternate"){
            if(window.screen.availWidth>768){
                navAlter[0].parentElement.parentElement.style.display="none"
                nav[0].parentElement.parentElement.style.display="block"
                template.style.gridTemplateColumns="250px 1fr"
            }
            else{
                navAlter[0].parentElement.parentElement.style.display="none"
                nav[0].parentElement.parentElement.style.display="block"
                fullNav() 
            }
        }
        else{
            console.log(ele.parentElement.parentElement);
            navAlter[0].parentElement.parentElement.style.display="flex"
            nav[0].parentElement.parentElement.style.display="none"
            template.style.gridTemplateColumns="var(--nav-alter) 1fr"
            mainHeader.style.display="flex"
            activeSec.classList.remove("non-active")
        }
    })
})
searchInput.forEach((ele,index)=>{
    ele.addEventListener("search",()=>{
        ele.nextElementSibling.style.display="none"
        if(index==0 || index==2){
            for(let i=3;i<template.children.length;i++){
                template.children[i].classList.add("non-active")
            }
            template.children[6].classList.remove("non-active")
            if(ele.value!==""){
                window.location.href=`#${ele.value}1`
                if(searched2 !== undefined &&`#${ele.value}1` !== searched2.id){
                    console.log(searched2.id);
                    searched2.style.backgroundColor=''
                }
                searched2=document.getElementById(`${ele.value}1`)
                if(searched2){
                    searched2=searched2.parentElement
                    searched2.style.backgroundColor='rgb(150, 197, 228)'
                }
            }
            else{
                ele.nextElementSibling.style.display="block"
                if(searched2){
                    searched2.style.backgroundColor=''
                }
            }
        }
        else{
            if(ele.value===""){
                console.log(searched);
                ele.nextElementSibling.style.display="block"
                if(searched!==undefined){
                    for(let i=0;i<7;i++){
                        searched.style.borderTop=""
                        searched.style.borderBottom=""
                        searched.style.backgroundColor=""
                        searched=searched.previousElementSibling
                    }
                }
            }
            else{
                console.log(searched);
                ele.nextElementSibling.style.display="none"
                if(searched && ele.value !== searched.id){
                    for(let i=0;i<7;i++){
                        searched.style.borderTop=""
                        searched.style.borderBottom=""
                        searched.style.backgroundColor=""
                        searched=searched.previousElementSibling
                    }
                }
                searched=document.getElementById(ele.value)
                if(searched){
                    window.location.href=`#${searched.id}`
                    for(let i=0;i<7;i++){
                        searched.style.borderTop="2px solid var(--main-color)"
                        searched.style.borderBottom="2px solid var(--main-color)"
                        searched.style.backgroundColor="rgb(150, 197, 228)"
                        searched=searched.previousElementSibling
                    }
                    searched=document.getElementById(ele.value)
                    }
            }
        }
    })
    ele.addEventListener("focus",()=>{
        ele.nextElementSibling.style.display="none"
    })
    ele.addEventListener("input",()=>{
        ele.nextElementSibling.style.display="none"
    }
    )
}
)
