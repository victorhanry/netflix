

function ProfileCard({ name, image}) {
    return (
        <div className="profile-card">
            <img src={image} alt={name} />
            <p>{name}</p>
        </div>
    )

}

export default ProfileCard