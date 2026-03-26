const BASE_URL =
  "https://crudcrud.com/api/3b31bbd1754f452e8d6f223154689e49/movies";

const form = document.getElementById("add-form");
const ul = document.getElementById("film-list");

const addNewMovie = async (movie) => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      body: JSON.stringify(movie),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    });
    const newMovie = await response.json();

    if (newMovie) {
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="game-item">
          <p>სახელი: ${newMovie.name}</p>
          <p>ხანგრძლივობა (წუთებში): ${newMovie.ganre}</p>
          <p>გამოშვების წელი: ${newMovie.releaseDate}</p>
        </div>
      `;
      ul.appendChild(li);
    }
  } catch (error) {
    console.log(error);
  }
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);

  const movie = {
    name: formData.get("name"),
    ganre: formData.get("ganre"),
    releaseDate: formData.get("releaseDate"),
  };

  await addNewMovie(movie);
  fetchAllMovies();
  form.reset();
});

const fetchAllMovies = async () => {
  const response = await fetch(BASE_URL);
  const allMovies = await response.json();

  ul.innerHTML = ""; // წაშლა რომ არ დუბლირდეს

  for (const movie of allMovies) {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="game-item">
        <p>სახელი: ${movie.name}</p>
        <p>ხანგრძლივობა (წუთებში): ${movie.ganre}</p>
        <p>გამოშვების წელი: ${movie.releaseDate}</p>
      </div>
    `;

    ul.appendChild(li);
  }
};

fetchAllMovies();
