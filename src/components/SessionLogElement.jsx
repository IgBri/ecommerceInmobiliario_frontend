import { Link } from "react-router-dom";
import { useContext, useEffect } from "react";
import { authContext } from "../context/authContext.js";
import { useNavigate } from "react-router-dom";

function SessionLogElement (user) {
    const {setUserLogued} = useContext(authContext);
    const navigate = useNavigate();
    const userInfo = user.user;
    const logout = async () => {
        try {
            await fetch("http://localhost:8080/api/sessions/logout", {
            method: "GET",
            credentials: "include"
            }).then(response => {
                return response.json();
            }).then(result => {
                console.log("result: ", result)
                if(result.status === "success"){
                    Swal.fire({
                        title: "Sesion cerrada",
                        text: result.message,
                        icon: "success",
                        timer: 1500
                    });
                    setTimeout( () => {
                        setUserLogued(false);
                        navigate("/")
                    }, 1500);
                }
            })
        } catch (error) {
            console.log("Error en logout", error)
        }
    };
    return(
        <>
            <div className="containerUserInfo">
                <div>
                    <p>Hola {userInfo.user}</p>
                    <div>
                        <button><Link to="/dashboard">Perfil del usuario</Link></button>
                        <button onClick={logout}>Cerrar sesion</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SessionLogElement;