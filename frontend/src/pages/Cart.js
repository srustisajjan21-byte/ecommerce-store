function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    window.location.reload();
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    window.location.reload();
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    window.location.reload();
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1
        style={{
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        Your Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <div className="card">
          <h2>Cart is Empty</h2>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              className="card"
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h2>{item.name}</h2>

                <p
                  style={{
                    marginTop: "10px",
                    color: "gray",
                  }}
                >
                  ${item.price}
                </p>

                <h3
                  style={{
                    marginTop: "10px",
                  }}
                >
                  Quantity: {item.quantity}
                </h3>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  style={{
                    width: "50px",
                  }}
                >
                  -
                </button>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  style={{
                    width: "50px",
                  }}
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    width: "120px",
                    background: "red",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div
            className="card"
            style={{
              marginTop: "30px",
              textAlign: "center",
            }}
          >
            <h2>Total: ${totalPrice}</h2>

            <button
              onClick={() => {
                window.location.href = "/checkout";
              }}
              style={{
                marginTop: "20px",
              }}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;