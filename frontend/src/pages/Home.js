import React from "react";

function Home() {
  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 999,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    },

    {
      id: 2,
      name: "Apple Watch",
      price: 599,
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
    },

    {
      id: 3,
      name: "Nike Shoes",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    },

    {
      id: 4,
      name: "Dyson Airwrap",
      price: 799,
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
    },
  ];

  const addToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert(product.name + " added to cart");
  };

  return (
    <div className="container">
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        Ecommerce Store 🛍️
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(300px,1fr))",
          gap: "30px",
        }}
      >
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h2
              style={{
                marginTop: "15px",
              }}
            >
              {product.name}
            </h2>

            <p
              style={{
                color: "gray",
                marginTop: "10px",
              }}
            >
              ${product.price}
            </p>

            <button
              onClick={() =>
                addToCart(product)
              }
              style={{
                marginTop: "15px",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;