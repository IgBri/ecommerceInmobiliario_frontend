import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function RegisterForm() {
    const [form, setForm] = useState({});
    const navigate = useNavigate();
    useEffect(() => {
        if(form === undefined || form === null){
            throw new Error("No hay form")
        }else {
            fetchData();
        };
    }, [form]);
    const registerProcess = async (e) => {
        try {
            e.preventDefault();
            let userObject = {};
            const formData = new FormData(document.getElementById("register_form_id"))
            formData.forEach((value, key) => {
                userObject[key] = value
            });
            if (!userObject.first_name || !userObject.last_name || !userObject.age || !userObject.dni || !userObject.email || !userObject.password | !userObject.userCondition || !userObject.phoneNumber) {
                throw new Error("Formulario de registro incompleto");
            };
            const userObjectVT = {
                first_name: userObject.first_name,
                last_name: userObject.last_name,
                email: userObject.email,
                age: Number(userObject.age),
                phoneNumber: Number(userObject.phoneNumber),
                dni: Number(userObject.dni),
                userCondition: userObject.userCondition,
                password: userObject.password
            };
            if(typeof userObjectVT.first_name !== "string" || typeof userObjectVT.last_name !== "string" || typeof userObjectVT.email !== "string" || typeof userObjectVT.age !== "number" || typeof userObjectVT.dni !== "number" || typeof userObjectVT.phoneNumber !== "number" || typeof userObjectVT.userCondition !== "string" || typeof userObjectVT.password !== "string"){
                throw new Error("Error en los tipos de datos del form");
            };
            setForm(userObjectVT);
        } catch (error) {
            console.log("Error en registerProcess: ", error)
        };
    };
    const fetchData = async () => {
        try {
            if(Object.keys(form).length > 0){
                const response = await fetch("http://localhost:8080/api/sessions/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form)
                })
                console.log("response: ", response)
                if(response.ok === false){
                    const result = await response.json();
                    throw new Error(result.error);
                };
                const result = await response.json();
                console.log("result: ", result)
                if(result.status === "success"){
                    // aqui se debera redirigir al panel de login
                    //navigate("/propertyCatalog")
                    console.log("Registro exitoso")
                };
            } else {
                console.log("El form esta vacio")
            }
        } catch (error) {
            console.log("Error en createUser: ", error)
        };
    };
    return (
        <>
            <form method="POST" id="register_form_id" onSubmit={registerProcess}>
                <div>
                    <label htmlFor="first_name_id">Nombre</label>
                    <input type="text" name="first_name" id="first_name_id" />
                </div>
                <div>
                    <label htmlFor="last_name_id">Apellido</label>
                    <input type="text" name="last_name" id="last_name_id" />
                </div>
                <div>
                    <label htmlFor="email_id">Correo electronico</label>
                    <input type="email" name="email" id="email_id" />
                </div>
                <div>
                    <label htmlFor="password_id">Contraseña</label>
                    <input type="password" name="password" id="password_id" />
                </div>
                <div>
                    <label htmlFor="dni_id">DNI</label>
                    <input type="number" name="dni" id="dni_id" />
                </div>
                <div>
                    <label htmlFor="age_id">Edad</label>
                    <input type="number" name="age" id="age_id" />
                </div>
                <div>
                    <label htmlFor="phone_number_id">Numero telefonico</label>
                    <input type="number" name="phoneNumber" id="phone_number_id" />
                </div>
                <div>
                    <label htmlFor="role_id">Rol de usuario</label>
                    <select type="text" name="userCondition" id="role_id">
                        <option value="owner">Propietario/a</option>
                        <option value="tenant">Inquilino</option>
                        <option value="user">Usuario</option>
                    </select>
                </div>
                <button type="submit">Registrar</button>
            </form>
        </>
    );
};

export default RegisterForm;