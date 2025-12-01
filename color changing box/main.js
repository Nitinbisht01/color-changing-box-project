var a=document.querySelector(".box");

a.addEventListener("mousemove",function(dets){

   // console.log(dets.x,dets.y);
    var v=(dets.x)-(a.getBoundingClientRect().left);
    if(v<250){
     var b= 255*(1-(v/250));
     a.style.backgroundColor=`rgb(${b},0,0)`;

    }
    if(v>250){
        var b=255*((v-250)/250);
        a.style.backgroundColor=`rgb(0,0,${b})`;
    }
   // while(v>0&&v<500){
   //   a.style.backgroundColor= rgb(255-v,0+v,0);
   // }

});