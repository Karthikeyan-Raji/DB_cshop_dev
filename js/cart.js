let cart=JSON.parse(localStorage.getItem("cart")) || []

function addCart(name,price){

cart.push({name,price,qty:1})

localStorage.setItem("cart",JSON.stringify(cart))

alert("Added to cart")

}


function loadCart(){

let container=document.getElementById("cartItems")

if(!container) return

let total=0

cart.forEach((item,i)=>{

total+=item.price*item.qty

container.innerHTML+=`

<div>

${item.name} - ₹${item.price}

<input type="number" value="${item.qty}" onchange="updateQty(${i},this.value)">

</div>

`

})

document.getElementById("total").innerText="Total ₹"+total

}

function updateQty(i,qty){

cart[i].qty=qty

localStorage.setItem("cart",JSON.stringify(cart))

location.reload()

}

loadCart()