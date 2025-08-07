import { useState, useEffect } from "react";
import PropertyCatalog from "./PropertyCatalog.jsx";

function Home () {
    const [properties, setProperties] = useState([]);

    useEffect( () => {
        fetch("http://localhost:8080/api/properties", {
            method: "GET",
        }).then( (data) => {
            console.log(data)
    
            if(!data.ok){
                alert("Error en la peticion al backend");
                throw new Error("data.ok = false")
            }
    
            return data.json();
        }).then( (result) => {
            const dataProperties = result.payload;
            console.log("dataProperties: ", dataProperties)

            setProperties(dataProperties);
        })
    }, [])

    console.log("properties: ", properties)



    
    return(
        <>
            <section id="homeMain_id">
                <PropertyCatalog properties={properties}/>
            </section>
        </>
    )
};

export default Home;