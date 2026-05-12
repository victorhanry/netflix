import { useNavigate } from "react-router-dom";
import { useContext } from "react";

import ProfileContext from "../ProfileContext";

function ProfileCard({ name, image }) {

    const navigate = useNavigate();

    const { setProfileImage } = useContext(ProfileContext);

    function enterProfile() {

        setProfileImage(image);

        navigate("/loading");
    }

    return (

        <div
            className="profile-card"
            onClick={enterProfile}
            style={{ cursor: "pointer" }}
        >

            <img src={image} alt={name} />

            <p>{name}</p>

        </div>

    );
}

export default ProfileCard;