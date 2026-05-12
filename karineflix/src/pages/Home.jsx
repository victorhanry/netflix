import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import MovieRow from "../components/MovieRow";

function Home() {
  return (
    <div className="home">

      <Navbar />

      <Banner />

      <MovieRow />

    </div>
  );
}

export default Home;