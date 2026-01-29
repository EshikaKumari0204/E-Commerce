export const updatecart=function(cartitems){
  const element =document.querySelector(".cartnumber");
  element.innerHTML=`<i class="fa-solid fa-cart-shopping ">${cartitems.length || 0}</i>`
}
//update the card items number in navbar