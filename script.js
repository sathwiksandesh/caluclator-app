var screen1=document.querySelector('.screen')
var buttons=document.querySelectorAll('.button-container button')

buttons.forEach((btn,idx)=>{
    btn.addEventListener('click',()=>{
        if(btn.innerHTML==='='){
            let result=eval(screen1.innerHTML)
            screen1.innerHTML=result
        }
        else if(btn.innerHTML==='C'){
            screen1.innerHTML='0'
        }
        else if(screen1.innerHTML==='0'){
            screen1.innerHTML=btn.innerHTML
        }else{
            screen1.innerHTML+=btn.innerHTML
        }
    })
})