import NavbarHome from "./NavbarHome.jsx";
import Logo from "./Logo.jsx";
import SessionElement from "./SessionElement.jsx";
import SessionLogElement from "./SessionLogElement.jsx";
import { useEffect, useState, useContext } from "react";
import { authContext } from "../context/authContext.js";

function Header() {
    const {userLogued, loginQuery, user} = useContext(authContext);
    useEffect(() => {
        loginQuery();
    }, [userLogued]);
    return (
        <>
            <header className="containerHeader">
                <div className="container c1">
                    <Logo />
                </div>
                <div className="container c2">
                    <NavbarHome />
                </div>
                <div className="container c3">
                    {userLogued === true ? <SessionLogElement user={user} /> : <SessionElement />}
                </div>
            </header>
        </>
    )
};

export default Header;