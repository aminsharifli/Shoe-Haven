let detailContainer = document.getElementById("detailContainer");

let products = [
    { id: 1, name: "Nike Air Max Running", price: 129.99, img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Adidas Casual Sneakers", price: 89.99, img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Jordan Basketball Pro", price: 149.99, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Cole Haan Oxford", price: 119.99, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80" },
    { id: 5, name: "Air Jordan 1 Low", price: 129.99, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245/c_scale,w_800/AIR+JORDAN+1+LOW.png" },
    { id: 6, name: "Nike Structure Plus", price: 179.99, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d/c_scale,w_800/NIKE+STRUCTURE+PLUS.png" }
];

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

let selectedProduct;

for (let i = 0; i < products.length; i++) {
    if (products[i].id == productId) {
        selectedProduct = products[i];
    }
}

if (selectedProduct) {
    detailContainer.innerHTML = `
        <div class="detail-container">
            <div class="detail-images">
                <div class="main-image">
                    <img src="${selectedProduct.img}">
                </div>
            </div>
            <div class="detail-info">
                <h1 class="detail-title">${selectedProduct.name}</h1>
                <div class="detail-price">$${selectedProduct.price}</div>
                <button class="detail-btn">Add to Cart</button>
            </div>
        </div>
`
} else {
    detailContainer.innerHTML = `
        <div style="text-align:center; padding:100px 0;">
            <h2>Product Not Found</h2>
            <a href="index.html">Back to Home</a>
        </div>
    `
}