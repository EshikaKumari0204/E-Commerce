import { getitemsfromLS } from "./getitemsfromLS";
import { updatecart } from "./updatecart";
export const itemaddedtocart=(e,id,stock)=>{
  const element=document.querySelector(`#card${id}`);
  let quantity=element.querySelector(".quan").textContent;
  let price=element.querySelector(".currprice").textContent;
   const items=getitemsfromLS();
   
   //check is element already present 
   const alreadyexist=
    items.find((curr)=>
      curr.id===id
    );
  
  console.log("prsent already",alreadyexist);
  //if item already present in local storage then update the quantity and price
  if(alreadyexist ){
    quantity=Number(quantity)+Number(alreadyexist.quantity);
        price=price.substring(1);
       price=parseFloat(price)*quantity;
          console.log(quantity,price);
       const updateitem={id,price,quantity};
       console.log(updateitem);
      const newcart=items.map((curr)=>{
        if(curr.id==id){
          return updateitem;
        }
        else{
          return curr;
        }
      })
         console.log(newcart);
      
      localStorage.setItem("cartproducts",JSON.stringify(newcart));
     
  }
  if(alreadyexist){
    return false;
  }
  
  //to remove the rupee sign
    price=price.substring(1);
  price=parseFloat(price)*quantity;
  price=price.toFixed(2);
  //get all the items from the LS 
 
  console.log(items);
  //add curr object info in LS
  items.push({id,price,quantity});
console.log(items);
  localStorage.setItem("cartproducts",JSON.stringify(items));
  updatecart(items);
}
