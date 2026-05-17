function Checkout() {
  return (
    <div
      style={{
        height: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "50px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1>Order Successful 🎉</h1>

        <p
          style={{
            marginTop: "15px",
            color: "gray",
          }}
        >
          Thank you for shopping with us.
        </p>

        <button
          style={{
            marginTop: "25px",
          }}
          onClick={() => {
            localStorage.removeItem("cart");
            window.location.href = "/";
          }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default Checkout;