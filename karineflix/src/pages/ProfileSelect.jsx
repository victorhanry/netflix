
import ProfileCard from "../components/ProfileCard"; 
import img1 from "../assets/img/icon1.jpeg";
import img2 from "../assets/img/icon2.jpeg";    

function ProfileSelect () {
    return (
        <div className="profile-screen">
            <h1 className="logo logo-top-left">NetFlix</h1>

            <h2>Quem está assistindo?</h2>
            <div className="profile-cards">

                <ProfileCard
                    name="Karine"
                    image={img1}
                />
                <ProfileCard
                    name="Victor"
                    image={img2}
                />

            </div>

            <button className="manage-profiles-btn">Gerenciar perfis</button>

        </div>
    );
}

export default ProfileSelect;