import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { authContext } from "../context/authContext.js";

function LoginForm () {
    const [form, setForm] = useState({});
    const navigate = useNavigate();
    const {userLogued, setUserLogued} = useContext(authContext);
    useEffect(() => {
        if(form !== undefined || form !== null){
            fetchData();
        }else {
            throw new Error("No hay form")
        };
    }, [form]);
    const loginProcess = async (e) => {
        try {
            e.preventDefault();
            let userObject = {};
            const formData = new FormData(document.getElementById("loginUserForm_id"))
            formData.forEach((value, key) => {
                userObject[key] = value
            });
            if (!userObject.dni || !userObject.password) {
                throw new Error("Formulario de login incompleto");
            };
            const userObjectVT = {
                dni: Number(userObject.dni),
                password: userObject.password
            };
            if(typeof userObjectVT.dni !== "number" || typeof userObjectVT.password !== "string"){
                throw new Error("Error en los tipos de datos del form");
            };
            setForm(userObjectVT);
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: error,
                icon: "error",
                timer: 2500
            });
        }
    };
    const fetchData = async () => {
        try {
            if(Object.keys(form).length > 0){
                const response = await fetch("http://localhost:8080/api/sessions/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                    credentials: "include"
                })
                if(response.ok === false){
                    const result = await response.json();
                    throw new Error(result.error);
                };
                const result = await response.json();
                if(result.status === "success"){
                    // aqui se debera redirigir al panel de login
                    Swal.fire({
                        title: "Bienvenido",
                        text: result.message,
                        icon: "success",
                        timer: 1500
                    });
                    setTimeout(() => {
                        setUserLogued(true)
                        navigate("/dashboard");
                    }, 1500);
                };
            } else {
                console.log("El form esta vacio || Esto se visualiza por ser la primer ejecucion del useEffect en el montaje del componente")
            }
        } catch (error) {
            console.log("Error en createUser: ", error)
        };
    };
    return(
        <>
            <form id="loginUserForm_id" onSubmit={loginProcess}>
                <div>
                    <label htmlFor="dni">DNI</label>
                    <input type="text" name="dni" />
                </div>
                <div>
                    <label htmlFor="">Contraseña</label>
                    <input type="password" name="password" />
                </div>
                <button type="submit">Iniciar sesion</button>
            </form>
        </>
    );
};

export default LoginForm;