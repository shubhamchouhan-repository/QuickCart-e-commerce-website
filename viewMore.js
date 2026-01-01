document.addEventListener("DOMContentLoaded",()=>{
    let products = JSON.parse(localStorage.getItem('products'))
    let productId = localStorage.getItem('productId')
    let productDetails = document.getElementById('productDetails')
    // console.log(products)
    // console.log(productId)


    if(productId && products){
            let selectedProduct=products.find((val)=>{
                return val.id==productId
            })
            console.log(selectedProduct)
            if(selectedProduct){
                productDetails.innerHTML=`
                <div id="container">
                
                <div>
                <img src="${selectedProduct.images[0]}"/>
                </div>

                <div id="info">

                <h2>${selectedProduct.title}</h2>
                <p><b>Brand: </b>${selectedProduct.brand}</p>
                <p><b>Category: </b>${selectedProduct.category}</p>
                <p><b>Description: </b>${selectedProduct.description}</p>
                <p><b>Price: </b><strong style="color: red ;">  &#8377 ${Math.round(selectedProduct.price)*88}</strong></p>

                <div>
                <button id="btn1">Add to Cart</button>
                <button id="btn2">Back to Home</button>
                </div>

                </div>
                
                
                
                </div>

                <div id="review">
                <h1>Customer Reviews</h1>
                <hr>
                ${selectedProduct.reviews.map(
                    (review)=>`
                    <div id="ratings">${"❤️".repeat(review.rating)}${"🖤".repeat(5 - review.rating)}
                    </div>
                    <p id="comment">${review.comment}</p>
                    <p id="name">By <strong>${review.reviewerName}</strong> on${new Date(review.date)}</p>
                    <hr>
                    `)
                   
                }
                </div>
                `
                document.getElementById('btn2').addEventListener('click',()=>{
                window.location.href="home.html"
                })
                document.getElementById('btn1').addEventListener('click',()=>{
                addToCart(selectedProduct)
                })
            }else{
                productDetails.innerHTML="<p>Product not found</p>"
            }
    }else{
        productDetails.innerHTML="<p>No Product Found</p>"
    }
    
    
})
function addToCart(product){
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    console.log(product)
    cart.push(product)
    localStorage.setItem('cart',JSON.stringify(cart))
    alert("Product Added SuccessFully!!!!")
}