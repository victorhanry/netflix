import { createContext } from "react";

const ProfileContext = createContext({
  profileImage: null,
  setProfileImage: () => {},
});

export default ProfileContext;
