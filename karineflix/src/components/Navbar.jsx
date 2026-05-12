

import { useContext } from "react";
import ProfileContext from "../ProfileContext";

function Navbar() {
    const { profileImage } = useContext(ProfileContext);
    return (
        <nav className="navbar">
            <h1 className="netflix-logo">Netflix</h1>
            <div className="navbar-right">
                <i className="fa-solid fa-magnifying-glass"></i>
                <img
                    src={profileImage || "https://i.imgur.com/2DhmtJ4.png"}
                    alt="perfil"
                />
            </div>
        </nav>
    );
}

export default Navbar;