import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Loading() {

  const navigate = useNavigate();

  useEffect(() => {

    setTimeout(() => {
      navigate("/home");
    }, 3000);

  }, []);

  return (

    <div className="loading-screen">

      <h1 className="loading-logo">
        NETFLIX
      </h1>

    </div>
  );
}

export default Loading;