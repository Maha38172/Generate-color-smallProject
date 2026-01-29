const colorBox=document.querySelector(".color_box")
const generateBtn=document.querySelector(".generate")
const boxs=document.querySelectorAll(".box")
const copyBtn=document.querySelectorAll(".copyBtn")
const colorsDiv=document.querySelectorAll(".color")
const hexValues=document.querySelectorAll(".hex_value")



generateBtn.addEventListener("click",generate)

function generate(){
    let colors=[];
    for(let i=0;i<6;i++){
        colors.push(generateColors())
    }
    colorsDiv.forEach((color,index)=>{
        color.style.background=colors[index]
    })
    hexValues.forEach((hex,index)=>{
           hex.textContent=colors[index]
    })
    
}

function generateColors(){
    let letters="0123456789ABCDEF";
    let hash="#";
    for(let i=0;i<6;i++){
        hash+=letters[Math.floor(Math.random()*16)]
    }
    
    return hash
}

generate()

colorBox.addEventListener("click",(e)=>{
    if(e.target.classList.contains("fa-copy")||e.target.classList.contains("fa-circle-check")){
        let hexcopy=e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexcopy)
        
        e.target.classList.remove("fa-copy")
        e.target.classList.add("fa-circle-check")
        
        if(e.target.classList.contains("fa-circle-check")){
            e.target.style.color="lightblue"
        }else{
            e.target.style.color=""
        }
        
        setTimeout(()=>{
            e.target.classList.add("fa-copy")
            e.target.classList.remove("fa-circle-check")
            
            if(e.target.classList.contains("fa-circle-check")){
            e.target.style.color="lightblue"
        }else{
            e.target.style.color=""
        }
        },1500)
    }else if(e.target.classList.contains("color")){
        let hexcolor=e.target.nextElementSibling.querySelector(".hex_value").textContent;
        let icon=e.target.nextElementSibling.querySelector(".copyBtn")
        navigator.clipboard.writeText(hexcolor)
        
        
        icon.classList.remove("fa-copy")
        icon.classList.add("fa-circle-check")
        
        if(icon.classList.contains("fa-circle-check")){
            icon.style.color="lightblue"
        }else{
            icon.style.color=""
        }
        
        setTimeout(()=>{
            icon.classList.add("fa-copy")
            icon.classList.remove("fa-circle-check")
            
            if(icon.classList.contains("fa-circle-check")){
            icon.style.color="lightblue"
        }else{
            icon.style.color=""
        }
        },1500)
    }
})


