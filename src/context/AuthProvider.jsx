import { authContext } from "./authContext.js";
import { useState } from "react";

function AuthProvider ({children}) {
    const [userLogued, setUserLogued] = useState(false);
    const [user, setuser] = useState({});
    const [activeUser, setActiveUser] = useState(false);

    const loginQuery = async () => {
        let responseQuery = {};
        try {
            await fetch("http://localhost:8080/api/sessions/current", {
            method: "GET",
            credentials: "include"
            }).then(response => {
                if(response.ok === false){
                    setActiveUser(false);
                    return response.json();
                } else {
                    setActiveUser(true)
                    return response.json();
                }
            }).then(result => {
                if (result.status === "error") {
                    const errorMessage = {
                        status: "active",
                        message: "Error aun sin nombre"
                    }
                    return responseQuery = errorMessage;
                } else if (result.status === "success") {
                    setuser(result.payload.user);
                    setUserLogued(true);
                    const successMessage = {
                        status: "inactive",
                        message: "Error aun sin nombre"
                    };
                    return responseQuery =  successMessage;
                } else {
                    console.log("Situacion no controlada")
                }
            });
            return responseQuery;
        } catch (error) {
            console.log("Error en loginQuery: ", error)
        };
    };
    return(
        <>
            <authContext.Provider value={{userLogued, setUserLogued, loginQuery, user, activeUser, setActiveUser}}>
                {children}
            </authContext.Provider>
        </>
    );
};

export default AuthProvider;