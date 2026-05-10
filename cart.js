let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

let cartItems =
    document.getElementById("cartItems");

let productCost = 0;

function displayCart(){

    cartItems.innerHTML = "";

    productCost = 0;

    if(cart.length === 0){

        cartItems.innerHTML = `

        <h3 class="empty-cart">

            Your cart is empty

        </h3>

        `;

        document.getElementById("productCost").innerText = "0";

        document.getElementById("gst").innerText = "0";

        document.getElementById("finalTotal").innerText = "0";

        return;
    }

    cart.forEach(function(product, index){

        productCost +=
            product.price * product.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${product.image}">

            <div class="cart-details">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <div class="quantity-controls">

                    <button onclick="decreaseQuantity(${index})">

                        -

                    </button>

                    <span>

                        ${product.quantity}

                    </span>

                    <button onclick="increaseQuantity(${index})">

                        +

                    </button>

                </div>

                <button class="remove-btn"
                onclick="removeItem(${index})">

                    Remove

                </button>

            </div>

        </div>

        `;
    });

    let gst =
        (productCost * 12) / 100;

    let delivery = 50;

    let total =
        productCost + gst + delivery;

    document.getElementById("productCost").innerText =
        productCost.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("finalTotal").innerText =
        total.toFixed(2);
}

displayCart();

function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;
    }
    else{

        cart.splice(index,1);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

function placeOrder(){

    let fullName =
        document.getElementById("fullName").value.trim();

    let phone =
        document.getElementById("phone").value.trim();

    let house =
        document.getElementById("house").value.trim();

    let place =
        document.getElementById("place").value.trim();

    let district =
        document.getElementById("district").value.trim();

    let state =
        document.getElementById("state").value.trim();

    let pincode =
        document.getElementById("pincode").value.trim();

    let orderMessage =
        document.getElementById("orderMessage");

    if(
        fullName === "" ||
        phone === "" ||
        house === "" ||
        place === "" ||
        district === "" ||
        state === "" ||
        pincode === ""
    ){

        orderMessage.style.color = "red";

        orderMessage.innerText =
            "Please fill all delivery details";

        return;
    }

    if(!/^\\d{10}$/.test(phone)){

        orderMessage.style.color = "red";

        orderMessage.innerText =
            "Enter valid 10 digit phone number";

        return;
    }

    if(!/^\\d{6}$/.test(pincode)){

        orderMessage.style.color = "red";

        orderMessage.innerText =
            "Enter valid 6 digit PIN code";

        return;
    }

    orderMessage.style.color = "green";

    orderMessage.innerText =
        "Order placed successfully!";

    localStorage.removeItem("cart");

    setTimeout(function(){

        window.location.href =
            "success.html";

    },1500);
}