import React, { useEffect, useState } from "react";
import Search from "./component/search.jsx";
import Spinner from "./component/spinner.jsx";
import MovieCard from "./component/MovieCard.jsx";

const API_BASE_URL = `https://api.themoviedb.org/3`;

const API_KEY = import.meta.env.VITE_TMBD_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  // creating a box to store all movies that we are fething
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const endpoint =query
      ?`${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
      : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("failed");
      }
      const data = await response.json();

      if (data.error == "false") {
        setErrorMessage(data.error || "failed to fetch movies");
        setMovieList([]);
        return;
      }
      setMovieList(data.results || []);
    } catch (error) {
      console.error(`error fetching movies:${error}`);
      setErrorMessage(`Error fetching movies please try again later`);
    } finally {
      // bcz if we succeed we will show the movies by data.result and if not we will show the error message

      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchMovies(searchTerm);
  }, [searchTerm]);

  return (
    <div className="pattern">
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without Hassel
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        {/* here we are doing complex conditional rendering to display the movies which we have fetch from the api in ul . this we are doing in secttion tag .if you are mapping any element you have to provide key to each individual element. this is needed if we are deleting some off the element .*/}

        <section className="All_movies">
          <h2 className="mt-[40px]">All Movies</h2>
          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {/* we have used props when calling moviecard .this wil help us to pass all information fron here to movie card */}
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>

        <h1 className="text-white">{searchTerm}</h1>
      </div>
    </div>
  );
}

export default App;
