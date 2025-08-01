var demo = document.querySelector(".demo");
var button = document.querySelector("button");


document.addEventListener("dragend",function(e){
    
 demo.style.position="absolute";
 demo.style.transform="translate(-50%,-50%)";
 demo.style.left=`${e.clientX}px`;
 demo.style.top=`${e.clientY}px`;




   

})
