import RegisterButton from "./RegisterButton.jsx";
import LoginForm from "./LoginForm.jsx";

function SessionElement() {
    return (
        <>
            <div className="containerSession">
                <LoginForm />
                <RegisterButton />
            </div>
        </>
    );
}

export default SessionElement;