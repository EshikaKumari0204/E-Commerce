import { getitemsfromLS } from "./getitemsfromLS"
import { updatecart } from "./updatecart";
export const removefromcart=(id)=>{
  let cartitems=getitemsfromLS();
  //remove that element from LS
  cartitems=cartitems.filter((curr)=>curr.id!=id);
  //update the LS
  localStorage.setItem("cartproducts",JSON.stringify(cartitems));
  //delete that div also from ui
  const element=document.querySelector(`#card${id}`);
  element.remove();
  //update the cartitems from ui
  updatecart(cartitems);
}