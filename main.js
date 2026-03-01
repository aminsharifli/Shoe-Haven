let productsDiv = document.getElementById("products");
let cartList = document.getElementById("cartList");
let cartcount = document.getElementById("cartcount");
let totalPriceDiv = document.getElementById("totalPrice");

let sebet = [];

let products = [
    { id: 1, name: "Nike Air Max Running", price: 129.99, img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Adidas Casual Sneakers", price: 89.99, img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Jordan Basketball Pro", price: 149.99, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Cole Haan Oxford", price: 119.99, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80" },
    { id: 5, name: "Air Jordan 1 Low", price: 129.99, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/7b358c9d-d551-4e97-9f11-3a849ede1bfe/AIR+JORDAN+1+LOW.png" },
    { id: 6, name: "Nike Structure Plus", price: 179.99, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a5365e84-ddd5-4d69-bcac-6deb69b2cb81/NIKE+STRUCTURE+PLUS.png" }
];


for (let i = 0; i < products.length; i++) {
  productsDiv.innerHTML += `
    <div class="product-card">
      <div class="product-image" onclick="showDetail(${products[i].id})" style="cursor:pointer;">
        <img src="${products[i].img}">
      </div>
      <div class="product-info">
        <h3>${products[i].name}</h3>
        <p class="product-price">$${products[i].price}</p>
        <button class="add-to-cart" onclick="addbasket(${products[i].id})">
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

function opencart() {
  let modal = document.getElementById("modal");
  if (modal.style.display == "flex") {
    modal.style.display = "none";
  } else {
    modal.style.display = "flex";
  }
}

function addbasket(id) {
  let tapildi = false;
  for (let i = 0; i < sebet.length; i++) {
    if (sebet[i].id == id) {
      sebet[i].count++;
      tapildi = true;
    }
  }
  if (tapildi == false) {
    sebet.push({ id: id, count: 1 });
  }
  updateCart();
}


function updateCart() {
  cartList.innerHTML = "";
  let total = 0;
  for (let i = 0; i < sebet.length; i++) {
    let product;
    for (let j = 0; j < products.length; j++) {
      if (products[j].id == sebet[i].id) {
        product = products[j];
      }
    }

    total += product.price * sebet[i].count;
    cartList.innerHTML += `
      <div class="cart-item">
        <img src="${product.img}">
        <span>${product.name}</span>
        <div>
          <button class="qty-btn" onclick="changeQty(${i}, -1)">-</button>
          ${sebet[i].count}
          <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
        </div>
        <span>$${(product.price * sebet[i].count).toFixed(2)}</span>
        <button class="remove-btn" onclick="removeItem(${i})">X</button>
      </div>
    `;
  }
  totalPriceDiv.innerHTML = "Total: $" + total.toFixed(2);
  cartcount.innerHTML = sebet.length;
}

function changeQty(index, amount) {
  sebet[index].count += amount;
  if (sebet[index].count <= 0) {
    sebet.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  sebet.splice(index, 1);
  updateCart();
}

function showDetail(productId) {
  window.location.href = "detail.html?id=" + productId;
}