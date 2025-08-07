import { Link } from "react-router-dom";

function Logo () {
    return(
        <>
            <div className="containerLogo">
                <Link to="/home"><p>Inmobiliaria <br /><span>Paletta</span></p></Link>
            </div>
        </>
    )
};

export default Logo;