const API_KEY = "ed432eb0"; // ⛔ ПЕРЕД ЗАГРУЗКОЙ В GITHUB СТЕРЕТЬ

const searchBtn = document.getElementById("searchBtn");
const moviesContainer = document.getElementById("movies");

searchBtn.addEventListener("click", searchMovies);

// 🔹 Фильм по умолчанию (гарантированно работает)
window.addEventListener("load", () => {
  fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=Inception`)
    .then(res => res.json())
    .then(movie => {
      moviesContainer.innerHTML = `
        <div class="movie-card">
          <img src="${movie.Poster}">
          <div class="movie-info">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
          </div>
        </div>
      `;
    });
});

function searchMovies() {
  const query = document.getElementById("movieInput").value;

  if (query === "") {
    moviesContainer.innerHTML = "<p>Введите название фильма</p>";
    return;
  }

  fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
    .then(res => res.json())
    .then(data => {
      moviesContainer.innerHTML = "";

      if (data.Response === "True") {
        data.Search.forEach(movie => {
          moviesContainer.innerHTML += `
            <div class="movie-card">
              <img src="${
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }">
              <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
              </div>
            </div>
          `;
        });
      } else {
        moviesContainer.innerHTML = "<p>Фильмы не найдены</p>";
      }
    })
    .catch(() => {
      moviesContainer.innerHTML = "<p>Ошибка загрузки данных</p>";
    });
}
