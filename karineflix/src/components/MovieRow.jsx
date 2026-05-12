import { useState } from "react";

import MovieCard from "./MovieCard";
import VideoModal from "./VideoModal";

function MovieRow() {

  const [selectedVideo, setSelectedVideo] = useState(null);

  const movies = [

    {
      title: "Nosso Primeiro Momento",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974",
      src: "/videos/video1.mp4"
    },

    {
      title: "Momentos Engraçados",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974",
      src: "/videos/video2.mp4"
    },

    {
      title: "Nossas Memórias",
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1974",
      src: "/videos/video3.mp4"
    }

  ];

  return (

    <>
    
      <div className="movie-row">

        <h2>Continuar assistindo ❤️</h2>

        <div className="movie-list">

          {movies.map((movie, index) => (

            <div
              key={index}
              onClick={() => setSelectedVideo(movie)}
            >

              <MovieCard
                title={movie.title}
                image={movie.image}
              />

            </div>

          ))}

        </div>

      </div>

      <VideoModal
        video={selectedVideo}
        closeModal={() => setSelectedVideo(null)}
      />

    </>
  );
}

export default MovieRow;