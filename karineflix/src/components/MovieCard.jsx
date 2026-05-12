function MovieCard({ image, title }) {

  return (

    <div className="movie-card">

      <img src={image} alt={title} />

      <div className="movie-overlay">

        <h3>{title}</h3>

        <p>
          Um dos nossos momentos especiais ❤️
        </p>

        <button>
          ▶ Assistir
        </button>

      </div>

    </div>
  );
}

export default MovieCard;