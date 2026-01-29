import { changequantity } from "./changequantity";
import { itemaddedtocart } from "./itemaddedtocart";
const productcontainer=document.getElementById("products-grid");
const producttemplate=document.getElementById("product-template");
export const showproduct=function(products){
//iterate over each json object
products.forEach((prod)=>{
  //destructure each attribute 
  const {id,name,category,brand,price,stock,description,image}=prod;
  //get access to template html structure    (importNode is use to get copy of template from html file ,true is marked to get inner html also)
  const prodcard=document.importNode(producttemplate.content,true);
  // console.log(prodcard);
  //now get the required html element of product card and put the data from the api
  const cate=prodcard.querySelector(".category");
   const img=prodcard.querySelector(".productimage");
    const prodname=prodcard.querySelector(".productname");
   const info= prodcard.querySelector(".productinfor");
   const currprice=prodcard.querySelector(".currprice");
   const realprice=prodcard.querySelector(".realprice");
   const stockquan=prodcard.querySelector(".stocknum");
    const quan=prodcard.querySelector(".quan");
    const heading=document.querySelector(".products-heading");
  //   console.log(heading);
 const productcard=prodcard.querySelector(".productcard");
//  console.log(productcard.getAttribute("id"));
productcard.setAttribute("id",`card${id}`);
    heading.textContent="Explore our Trending Products";
   cate.textContent=category;
   img.src=image;
   info.textContent=description;
   currprice.textContent=`₹${price}`;
   realprice.textContent=`₹${price*4}`;
   stockquan.textContent=stock;
   prodname.textContent=name;
     //  ADDING EVENT LISTENER TO CHANGE THE QUANTITY
    const quantitybutton=prodcard.querySelector(".quantitycontrol");
  //  console.log( quantitybutton);
   quantitybutton.addEventListener("click",(e)=>{
    changequantity(e,id,stock);
   })
  //  ADDING EVENT LISTENER TO ADD TO CART BUTTON
  const addtocart=prodcard.querySelector(".addtocart");
  addtocart.addEventListener("click",(e)=>{
    itemaddedtocart(e,id,stock);
  })
   productcontainer.append(prodcard);
});
}