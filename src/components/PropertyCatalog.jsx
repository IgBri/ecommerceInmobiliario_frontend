import { useState } from "react";
import CardProperty from "./Card-property.jsx";

function PropertyCatalog({ properties }) {
    //const [objectProperties, setObjectProperties] = useState({});
    console.log(properties)

    properties.forEach((p) => {
        console.log(p)
    })

    //console.log(individualProperty)
    return (
        <>
            <div className="cardProperty">
                {properties.forEach((p) => {
                    <CardProperty property={p}/>
                })}
            </div>
        </>
    )
};

export default PropertyCatalog;