import { calculateprice } from "./calculateprice";
import { getitemsfromLS } from "./getitemsfromLS";
import {updatecart} from "./updatecart"
export const incrementdecrement=(event,id,price,stock)=>{
  const element=document.querySelector(`#card${id}`);
  //get that element from localstorage
  const items=getitemsfromLS();
  console.log(items,"items");
  const exist =items.find((curr)=>{
    return curr.id===id
  })
  console.log(exist);
let quantity=1;
let totalprice;
   if(exist ){
   quantity=parseFloat(exist.quantity);
   totalprice=exist.price;
  console.log(quantity,totalprice);
   }
   else{
    totalprice=price;
    price=price;
   }
     console.log(quantity,totalprice);
   if(event.target.className=="increment"){
    console.log(event.target.className);
    console.log("+ clicked");
     if(quantity==stock){
      quantity=stock;
     }
     else{
       quantity=parseFloat(quantity);
       quantity+=1;
     }
    }
     else if(event.target.className=="decerement"){
       console.log(event.target.className);
       console.log("- clicked");
       if(quantity>1){
      quantity-=1;
       }
     }
    
     totalprice=parseFloat(quantity)*Number(price);
     totalprice=totalprice.toFixed(2);
    console.log(quantity,totalprice);
      const quantityupdate=element.querySelector(".quantityofprod");
    
    quantityupdate.textContent=quantity;
     const priceupdate=element.querySelector(".cartprodprice");
    priceupdate.textContent=totalprice;
      console.log(quantityupdate,priceupdate);
    const updateditem={id,price:totalprice,quantity};
    const updatedcart=items.map((curr)=>{
      return curr.id===id? updateditem : curr;
    })
    localStorage.setItem("cartproducts",JSON.stringify(updatedcart));
     
    updatecart(updatedcart);
    calculateprice();
}