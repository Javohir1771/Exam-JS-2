let movies = [
  {
    "Title": "Patton Oswalt: Annihilation",
    "movie_year": 2017,
    "Categories": "Uncategorized",
    "imdb_rating": 7.4,
    "runtime": 66,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "New York Doll",
    "movie_year": 2005,
    "Categories": "Documentary|Music",
    "imdb_rating": 7.9,
    "runtime": 75,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Vacation",
    "movie_year": 2015,
    "Categories": "Action|Adventure|Comedy|Family",
    "imdb_rating": 6.1,
    "runtime": 99,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Mickey's House of Villains",
    "movie_year": 2001,
    "Categories": "Animation|Comedy|Family|Fantasy|Horror",
    "imdb_rating": 6.6,
    "runtime": 0,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "And Then I Go",
    "movie_year": 2017,
    "Categories": "Drama",
    "imdb_rating": 7.6,
    "runtime": 99,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "An Extremely Goofy Movie",
    "movie_year": 2000,
    "Categories": "Animation|Comedy|Family|Sport",
    "imdb_rating": 6.4,
    "runtime": 79,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Peter Rabbit",
    "movie_year": 2018,
    "Categories": "Adventure|Animation|Comedy|Family|Fantasy",
    "imdb_rating": 6.6,
    "runtime": 95,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Love Songs",
    "movie_year": 2007,
    "Categories": "Uncategorized",
    "imdb_rating": 7.2,
    "runtime": 91,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "89",
    "movie_year": 2017,
    "Categories": "Uncategorized",
    "imdb_rating": 8.1,
    "runtime": 91,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "The Foster Boy",
    "movie_year": 2011,
    "Categories": "Drama",
    "imdb_rating": 7.4,
    "runtime": 107,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Forever My Girl",
    "movie_year": 2018,
    "Categories": "Drama|Music|Romance",
    "imdb_rating": 6.4,
    "runtime": 108,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Tom Segura: Disgraceful",
    "movie_year": 2018,
    "Categories": "Comedy|Documentary",
    "imdb_rating": 7.5,
    "runtime": 0,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "The Secret Rules of Modern Living: Algorithms",
    "movie_year": 2015,
    "Categories": "Documentary",
    "imdb_rating": 7.5,
    "runtime": 58,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Secrets in the Fall",
    "movie_year": 2015,
    "Categories": "Family",
    "imdb_rating": 7.3,
    "runtime": 0,
    "ImageURL": "1200x675mf.jpg.png"
  },
  {
    "Title": "Silent Night",
    "movie_year": 2017,
    "Categories": "Comedy|Drama",
    "imdb_rating": 7.5,
    "runtime": 100,
    "ImageURL": "1200x675mf.jpg.png"
  }
];

let container = document.querySelector(".pokemon-container");
let searchInput = document.getElementById("movie");
let searchBtn = document.querySelector(".search");

function displayMovies(movieList = movies) {
  container.innerHTML = "";

  let limitedMovies = movieList.slice(0, 15);

  limitedMovies.forEach(movie => {
    let hours = Math.floor(movie.runtime / 60);
    let minutes = movie.runtime % 60;
    let runtimeText = `${hours > 0 ? hours + " hr " : ""}${minutes} min`;

    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="smaller">
        <img src="${movie.ImageURL}" alt="${movie.Title}" class="imgg">
        <h4 class="four">${movie.Title}</h4>
        <div class="five">
          <p>${movie.imdb_rating}</p>
          <p>${movie.movie_year}</p>
          <p>${runtimeText}</p>
        </div>
        <p>${movie.Categories}</p>
        <button>More info</button>
      </div>
    `;

    container.appendChild(card);
  });
}

displayMovies();

searchBtn.addEventListener("click", () => {
  let text = searchInput.value.toLowerCase().trim();
  let filteredMovies = movies.filter(movie => 
    movie.Title.toLowerCase().includes(text)
  );
  displayMovies(filteredMovies);
});