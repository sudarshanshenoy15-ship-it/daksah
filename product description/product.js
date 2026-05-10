function addToCart(name, price, image){

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let existingProduct =
        cart.find(product => product.name === name);

    if(existingProduct){

        existingProduct.quantity++;
    }
    else{

        let product = {

            name:name,
            price:price,
            image:image,
            quantity:1

        };

        cart.push(product);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(name + " added to cart");
}