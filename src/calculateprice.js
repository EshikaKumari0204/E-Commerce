import { getitemsfromLS } from "./getitemsfromLS";
const subtotal=document.querySelector(".subtotal");
const finalprice=document.querySelector(".finalprice");
export const calculateprice=()=>{
    //get all items from LS
    const items=getitemsfromLS();
    console.log("calcula",items);
    let totalprice=items.reduce((acc,curr)=>{
      return  acc+parseFloat(curr.price);
    },0)
       totalprice=parseFloat(totalprice.toFixed(2));
           console.log( totalprice);
       subtotal.textContent=`₹${totalprice}`;
       finalprice.textContent=`₹${totalprice+50}`;
  }
       
