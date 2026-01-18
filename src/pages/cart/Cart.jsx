import React, { useEffect, useState } from "react";
import styles from "./Cart.module.css";
import axios from "axios";

const Cart = () => {
  const [userDetails, setUserDetails] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const userid = localStorage.getItem("userid");

  useEffect(() => {
    async function getCartItems() {
      try {
        const { data } = await axios.get(
          `http://localhost:5050/users/${userid}`
        );
        setUserDetails(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching cart items:", error);
        setIsLoading(false);
      }
    }
    getCartItems();
  }, []);

  const handleRemoveformCart = async (productid) => {
    try {
      const { data } = await axios.get(`http://localhost:5050/users/${userid}`);
      const updatedCart = data.cart
        .map((item) => {
          if (item.id === productid) {
            if (item.quantity > 1) {
              return {
                ...item,
                quantity: item.quantity - 1,
              };
            } else {
              return null;
            }
          }
          return item;
        })
        .filter((item) => item !== null);

      await axios.patch(`http://localhost:5050/users/${userid}`, {
        cart: updatedCart,
      });

      setUserDetails({ ...data, cart: updatedCart });
    } catch (error) {
      console.log("Error while removing product", error);
    }
  };

  const handleIncreaseQuantity = async (productid) => {
    try {
      const { data } = await axios.get(`http://localhost:5050/users/${userid}`);
      const updatedCart = data.cart.map((item) => {
        if (item.id === productid) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }
        return item;
      });

      await axios.patch(`http://localhost:5050/users/${userid}`, {
        cart: updatedCart,
      });

      setUserDetails({ ...data, cart: updatedCart });
    } catch (error) {
      console.log("Error increasing quantity", error);
    }
  };

  const handleClearCart = async () => {
    try {
      await axios.patch(`http://localhost:5050/users/${userid}`, {
        cart: [],
      });
      setUserDetails((prev) => ({ ...prev, cart: [] }));
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const handleBuyNow = async () => {
    try {
      const { data } = await axios.get(`http://localhost:5050/users/${userid}`);

      const updatedCart = data.cart.map((item) => ({
        ...item,
        status: "purchased",
      }));

      await axios.put(`http://localhost:5050/users/${userid}`, {
        ...data,
        cart: [],
        orders: [...(data.orders || []), ...updatedCart],
      });

      alert("Redirecting to checkout...");
      window.location.href = "/myorder"; // replace with Stripe session if needed
    } catch (error) {
      console.error("Error during Buy Now:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const totalPrice = (userDetails.cart || []).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  return (
    <main className={styles.cartContainer}>
      <h1>Your Cart</h1>
      <table className={styles.cartTable}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Brand</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {userDetails.cart.map((item) => (
            <tr key={item.id}>
              <td>
                <img src={item.image} alt={item.title} />
              </td>
              <td>{item.title.slice(0, 50)}...</td>
              <td>{item.brand}</td>
              <td>
                {item.quantity}
                <button className={styles.pluse}  onClick={() => handleIncreaseQuantity(item.id)}>➕</button>
              </td>
              <td>${item.price * item.quantity}</td>
              <td>
                <button onClick={() => handleRemoveformCart(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.totalContainer}>
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
      </div>

      <div className={styles.buyBtn}>
        <button className={styles.btn9} onClick={handleBuyNow}>
          BUY NOW
        </button>
        <button className={styles.btn9} onClick={handleClearCart}>
          CLEAR CART
        </button>
      </div>
    </main>
  );
};

export default Cart;
