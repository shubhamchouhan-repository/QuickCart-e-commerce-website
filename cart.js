document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})

function displayCart(){
    let cart = JSON.parse(localStorage.getItem('cart'))
    let cartContent = document.getElementById('cartContent')
    let totalPrice = document.getElementById('totalPrice')


    cartContent.innerHTML="";
    totalBill = 0;
    if(cart.length==0){
        cartContent.innerHTML='<p>Your Cart Empty Start <span><a href ="home.html">Shopping</a></span></p>'
        totalPrice.innerHTML=0;
    }

    cart.map((product, index)=>{
        totalBill += product.price;

        let prodElement = document.createElement('div')
        prodElement.setAttribute('class','prod-info')
        prodElement.innerHTML=`
            <div id="mainCart">
               <div> <img src="${product.thumbnail}"> </div>

               <div id="fordetailscart"> 
                <h3 style="text-align:center; color:#2c3e50; margin-top:-20px">${product.title}</h3>
               <h4 id="forStock">Availability: ${product.availabilityStatus}</h4>
               <p>category : ${product.category}</p>
               <p>Return Policy: ${product.returnPolicy}</p>
               <p>Shipping Information: ${product.shippingInformation}</p>
               <p>Stock: ${product.stock}</p>
               <p>Warranty Information : ${product.warrantyInformation}</p>
               <p>Price: &#8377 ${Math.round(product.price)*88}</p>
               
               </div>
               <div id="forbtnn">
                    <button onclick="RemoveFormCart(${index})">Remove</button>
               </div>

            </div>`
        cartContent.appendChild(prodElement)
    })
    document.getElementById('totalPrice').innerHTML=`<h2 id="forTotalprice">Total Price: &#8377 ${Math.round(totalBill)*88}</h2>`
    
}

function RemoveFormCart(i){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    console.log(cart)
    cart.splice(i,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    displayCart()
}