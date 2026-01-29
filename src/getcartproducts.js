/*get all ids from LS -> get all info related to those ids by api ->  iterate over the objects-> create a product clone for template ->show  correspoing data by destructing the current object -> */
import product from "../api/product.json";
import { getitemsfromLS } from "./getitemsfromLS";
import { getactualdata } from "./getactualdata";
import { removefromcart } from "./removefromcart";
import { incrementdecrement } from "./incrementdecrement";
import { calculateprice } from "./calculateprice";
import { updatecart } from "./updatecart";
//all product from api
console.log(product);
//all product in cart
const itemsincart=getitemsfromLS();
console.log(itemsincart);
//all cart-product info 
//get only those product whose id exist in cart
const products=product.filter((currprod)=>{
  return itemsincart.some((curr)=>
    currprod.id===curr.id 
  )
})
console.log(products);
const cartcontainer=document.querySelector(".cartproductcontainer");
console.log(cartcontainer,"cartcontainer");
const templatecart=document.getElementById("templateforcart");
 products.map((prod)=>{
  const {id,name,category,brand,price,stock,description,image}=prod;
  const prodclone=document.importNode(templatecart.content,true);
  // console.log(prodclone);
  prodclone.querySelector("#cardvalue").setAttribute("id",`card${id}`);
 prodclone.querySelector(".cartcategory").textContent=category;
  prodclone.querySelector(".cartimg").src=image;
 prodclone.querySelector(".cartprodname").textContent=name;
 const actualdata=getactualdata(id,price);
 console.log(actualdata);
 prodclone.querySelector(".quantityofprod").textContent=actualdata.quantity;
  prodclone.querySelector(".cartprodprice").textContent=`₹${actualdata.price}`;

  //REMOVE BUTTON FUNCTION
  const removebtn=prodclone.querySelector(".removebtn");
  removebtn.addEventListener("click",()=>{
    removefromcart(id);
  })
  //+ - BUTTON FUNCTION
  const quantitycontainer=prodclone.querySelector(".quantitycontainer");
  quantitycontainer.addEventListener("click",(e)=>{
    incrementdecrement(e,id,price,stock);
  })
cartcontainer.append(prodclone);

 }

 )
  //call the function to update the total price 
 calculateprice();
 updatecart(itemsincart);