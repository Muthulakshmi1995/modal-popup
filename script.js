const openBtn=document.getElementById("openBtn");
const modal=document.getElementById("modal");
const closeBtn=document.getElementById("closeBtn");
openBtn.addEventListener("click",function(){
    modal.style.display="flex";
})
closeBtn.addEventListener("click",function(){
    modal.style.display="none";
})
modal.addEventListener("click",function(){
    modal.style.display="none";
})
const modalContent=document.getElementById("modalContent");
modalContent.addEventListener("click",function(e){
    e.stopPropagation();
})
const okBtn=document.getElementById("okBtn");
okBtn.addEventListener("click",function(){
    modal.style.display="none";
})