let result=document.getElementById('result');
let btnBox=document.getElementById('btn-box');
btnBox.onclick=function(event){
    let btn=event.target;

    if(btn.tagName !="BUTTON") return;
    let value=btn.textContent.trim();

    if(value==='AC'){
        result.textContent=0;
    }else if(value==="="){
        result.textContent=eval(result.textContent);
    }else if(value==="exit"){
        result.textContent="0";
    }else if (value === "+/-") {
        if (result.textContent.startsWith("-")) {
            result.textContent = result.textContent.slice(1); 
        } else {
            result.textContent = "-" + result.textContent; 
        }
    }
    else{
        if(result.textContent==="0"){
            result.textContent=value;
        }else{
            result.textContent+=value;
        }
    }
}