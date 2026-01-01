let products = []
function fetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{
        products = val.products
        console.log(products)
        localStorage.setItem("products", JSON.stringify(products));
        fetchProduct(products);
    })
}

function fetchProduct(product){
    let output =""
    product.map((v)=>{
        // console.log(v)

        let fullStars = Math.floor(v.rating);   
        let emptyStars = 5 - fullStars;        
        let stars = "⭐".repeat(fullStars) + "☆".repeat(emptyStars);

       output+=`<div id="container">
             <img src="${v.images[0]}"/>
             <h2>${v.title}</h2>
             <h3>Price: &#8377;${Math.round(v.price)*88 }</h3>
             <p><strong>Rating:</strong> ${stars} </p>
            <button id="view" onclick="viewMore(${v.id})">View More</button>
            </div>
        `
       
    })
    document.getElementById("containerBox").innerHTML = output;
}



document.getElementById("searchProduct").addEventListener("input", function searchItem(e){
    let searchTerm = e.target.value.toLowerCase();
    // console.log(searchTerm)

    let filterProduct = products.filter((val)=>{
        return (val.title.toLowerCase().includes(searchTerm) ||
    val.category.toLowerCase().includes(searchTerm))
    })
    fetchProduct(filterProduct)
})

function viewMore(productId){
    localStorage.setItem("productId",productId);
    window.location.href="./viewMore.html"
}

fetchData()