// src/pages/MyOrders.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./MyOrders.module.css"; // You can reuse your cart styles if needed

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const userid = localStorage.getItem("userid");

  useEffect(() => {
    async function fetchOrders() {
      try {
        const { data } = await axios.get(`http://localhost:5050/users/${userid}`);
        setOrders(data.orders || []);
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to fetch orders", error);
        setIsLoading(false);
      }
    }

    fetchOrders();
  }, [userid]);
  
  const handleRemoveFromOrders = async (productid) => {
    try {
      const { data } = await axios.get(`http://localhost:5050/users/${userid}`);
      const updatedOrders = (data.orders || []).filter(item => item.id !== productid);

      await axios.patch(`http://localhost:5050/users/${userid}`, {
        orders: updatedOrders,
      });

      setOrders(updatedOrders);
    } catch (error) {
      console.error("Error removing order item:", error);
    }
  };

  

  if (isLoading) {
    return <h2>Loading your orders...</h2>;
  }

  return (
    <main className={styles.orderContainer}>
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table className={styles.cartTable}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Brand</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Status</th>
              <th>remove</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((item, index) => (
              <tr key={index}>
                <td>
                  <img src={item.image} alt={item.title} />
                </td>
                <td>{item.title}</td>
                <td>{item.brand}</td>
                <td>{item.quantity}</td>
                <td>${item.price * item.quantity}</td>
                <td>{item.status}</td>
                
                
                <td>
                  <button onClick={() => handleRemoveFromOrders(item.id)}>Remove</button>
                </td>
             
              </tr>
            ))}
          </tbody>
        </table> 
      )}
               
    </main>

  );
};

export default  MyOrders;
