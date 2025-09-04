import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({children}) => {
    const [isOpen, setIsOpen] = useState(true);
  const toggle = () => setIsOpen(!isOpen);
const menuItem = [
    { path: "/", name: "Dashboard" },
    { path: "/users", name: "Users" },
    { path: "/analytics", name: "Analytics" },
    { path: "/messages", name: "Messages" },
    { path: "/product", name: "Products" },
    { path: "/orders", name: "Orders" },
  ];

  return (
   <div className="container">
      <div className="sidebar" style={{ width: isOpen ? "240px" : "72px" }}>
        {/* Top Section */}
        <div className="top_section">
          <div className="logo" style={{ display: isOpen ? "block" : "none" }}>
            MyApp
          </div>
          <div className="bars" onClick={toggle} title="Toggle Sidebar">
            ☰
          </div>
        </div>


        {/* Menu Items */}
        <section className="menu_items">
          {menuItem.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              className="link"
              activeclassname="active"
              end
            >
              <div
                className="link_text"
                style={{ display: isOpen ? "block" : "none" }}
              >
                {item.name}
              </div>
            </NavLink>
          ))}
        </section>
      </div>


      {/* Main Content */}
      <main className="main_content">{children}</main>
    </div>

  )
}

export default Sidebar
