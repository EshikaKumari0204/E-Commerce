import { updatecart } from "./updatecart";

export const  getitemsfromLS=()=>{
  let items=localStorage.getItem("cartproducts");
  //if there are no items in Local storage return empty array
  if(!items){
     
    return [];
  }
  else{
    //convert json to JS object
   items= JSON.parse(items);
 
  //  updatecart(items);
  return items;
  }
}