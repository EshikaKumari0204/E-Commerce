export const changequantity=function(event,id,stock){
   //get the element which generated the event 
   const element =document.querySelector(`#card${id}`);
   const  butt=event.target;
   console.log(butt);
   //get the element where quantity is shown
   const quantity=element.querySelector(".quan");
   //get current quantity and convert to number 
  let data=parseInt(quantity.textContent);
  
  if(butt.className=="increase"){
    if(data<stock){
      data+=1;
      console.log(data);
    }
    else{
      data=stock;
    }
    
  }
   else if(butt.className=="decrease"){
    if(data>1){
      data-=1;
    }
  }
    quantity.textContent=data;
  

}