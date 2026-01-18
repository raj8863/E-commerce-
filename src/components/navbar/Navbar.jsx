import React, { useState, Fragment } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { SiShopee } from 'react-icons/si';
import axios from 'axios';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const userId = localStorage.getItem('userid');

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const logout = () => {
    localStorage.removeItem('userid');
    navigate('/');
  };

  const deleteProfile = async () => {
    const confirmation = window.confirm('Are you sure you want to delete your profile?');
    if (!confirmation) return;

    if (!userId) {
      alert('User ID not found. Please log in again.');
      return;
    }

    try {
      const response = await axios.delete(`http://localhost:5050/users/${userId}`);
      if (response.status === 200 || response.status === 204) {
        alert('Profile deleted successfully.');
        logout();
      } else {
        alert('Unexpected response from the server.');
      }
    } catch (error) {
      console.error('Error deleting profile:', error);
      alert('An error occurred while deleting the profile.');
    }
  };

  return (
    <nav className={styles.navbar}>
      <figure className={styles.logo}>
        <SiShopee />
        <span>Shopee</span>
      </figure>

      <ul className={styles.navLinks}>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? styles.active : '')}
          >
            Home
          </NavLink>
        </li>

        {userId ? (
          <Fragment>
            <li>
              <NavLink
                to="/allproducts"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                All Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cart"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                Cart
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/myorder"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                My Orders
              </NavLink>
            </li>
            <li className={styles.dropdown} onClick={toggleDropdown}>
              <div className={styles.dropdownToggle}>Profile</div>
              {isDropdownOpen && (
                <ul className={styles.dropdownMenu}>
                  <li>
                    <NavLink to={`/edit/${userId}`}>Edit Profile</NavLink>
                  </li>
                  <li onClick={deleteProfile}>Delete Profile</li>
                  <li onClick={logout}>Logout</li>
                </ul>
              )}
            </li>
          </Fragment>
        ) : (
          <Fragment>
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/signup"
                className={({ isActive }) => (isActive ? styles.active : '')}
              >
                Signup
              </NavLink>
            </li>
          </Fragment>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
