const i=document.querySelectorAll(".images img");
const selectedimage = document.getElementById("selectimg");
i.forEach(image=>{
    image.addEventListener("click",(event)=>{
        i.forEach(img=>{
            img.classList.remove("active");
        });
        event.target.classList.add("active");
        selectedimage.src=event.target.src;
        selectedimage.style.display="block";
    });
});