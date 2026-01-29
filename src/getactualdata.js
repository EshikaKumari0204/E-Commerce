import { getitemsfromLS } from "./getitemsfromLS";
export const getactualdata=(id,price)=>{
  const cartitemsfroLS=getitemsfromLS();
  console.log("cartitems",cartitemsfroLS);
  const exist=cartitemsfroLS.find((curr)=>{
    return curr.id===id;
  })
  const quantity=1;
  if(exist)
    {
      return {quantity:exist.quantity,price:exist.price}
}
return {quantity:1,price};
}