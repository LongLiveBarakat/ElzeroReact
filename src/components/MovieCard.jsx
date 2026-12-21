function MovieCard({ name, rate }) {
  return (
    <>
      <div className="movie-card">
        <h1>Movie name is: {name} </h1>
        <h1>Movie rate is: {rate} </h1>
      </div>
    </>
  );
}

export default MovieCard;
