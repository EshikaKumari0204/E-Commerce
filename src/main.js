import './style.css'
import product from "../api/product.json";
import { showproduct } from './showproduct';
import { getitemsfromLS } from './getitemsfromLS';
import {updatecart} from "./updatecart"
//console.log(product);
// extract information from each json object from the api and show in the product card and append in product container 
showproduct(product);
//to get number of items in local storage and the cart innavbar isupdated 
document.addEventListener("DOMContentLoaded",()=>{
  const items=getitemsfromLS();
  console.log("items on document load",items);
  updatecart(items);
})


