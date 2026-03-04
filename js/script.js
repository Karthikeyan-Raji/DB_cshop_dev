let slides=document.querySelectorAll(".slide")

let index=0

function showSlide(){

slides.forEach(s=>s.style.display="none")

index++

if(index>slides.length){
index=1
}

slides[index-1].style.display="block"

}

setInterval(showSlide,3000)