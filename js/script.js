const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");
const selectQuality = document.querySelector("#filter-quality");
const selectGenre = document.querySelector("#filter-genre");
const minimumRating = document.querySelector("#filter-rating");
const selectYear = document.querySelector("#filter-year");
const selectLanguage = document.querySelector("#filter-language");
const selectLimit = document.querySelector("#filter-limit");


const BASE_URL = "https://movies-api.accel.li/api/v2/";
console.log(BASE_URL);

let defaultFilter = {
    query_term: "",
    quality: "all",
    genre: "all",
    minimum_rating: 0,
    year: 0,
    language: "all",
    limit: 20,
};


const fetchMovies = async (filters = defaultFilter) => {

    const queryPara = Object.entries(filters)
        .map(([key, value]) => `${key}=${value}`)
        .join("&");

    const finalURL = `${BASE_URL}list_movies.json?${queryPara}`;
    let response = await fetch(finalURL);
    let data = await response.json();
    // console.log(data.data.movies);
    return data.data.movies;
};

const displayMovies = (movies) => {
    const movie_grid = document.getElementById("movie_grid")
    movie_grid.innerHTML = ``
    movies.forEach((movie) => {
        const card = document.createElement("div");
        card.className = "group flex flex-col gap-2 w-full max-w-40 sm:max-w-none"
        card.innerHTML = `
                
                <div
                    class="relative bg-[#1D1D1D] p-[5px] border-2 border-white group-hover:border-[#6AC045] rounded-xs shadow-lg overflow-hidden transition-all duration-300 cursor-pointer">

                    <img src="${movie.medium_cover_image}" alt="movie_poster"
                        class="w-full h-auto object-cover rounded-xs">

                    <div
                        class="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">                        
                        <i class="fa-solid fa-star text-[#6AC045] text-3xl mb-1.5"></i>

                        <p class="text-white text-xl font-bold mb-5 tracking-wide">
                        ${movie.rating}
                        </p>
  
                        <div class="text-white text-lg font-bold leading-snug mb-6">
                            ${movie.genres.map(g => `<p>${g}</p>`).join("")}
                        </div>

                        <!-- View Details Action Button -->
                        <button
                            class="bg-[#6AC045] hover:bg-[#59a339] text-white text-sm font-bold py-2 px-5 rounded transition-colors duration-200 cursor-pointer">
                            View Details
                        </button>
                    </div>
                </div>

                <div class="px-1 flex flex-col gap-0.5">
                    <h3 class="text-white text-base font-bold truncate group-hover:text-gray-300 cursor-pointer">
                        ${movie.title_english}
                    </h3>
                    <span class="text-zinc-500 text-sm font-semibold">
                        ${movie.year}
                    </span>
                </div>
            `
        movie_grid.appendChild(card);
    });
}


searchInput.addEventListener("keyup", async (e) => {
    if (e.key == "Enter") {
        defaultFilter.query_term = searchInput.value.trim();
        defaultFilter.quality = selectQuality.value;
        defaultFilter.genre = selectGenre.value;
        defaultFilter.minimum_rating = minimumRating.value;
        defaultFilter.year = selectYear.value;
        defaultFilter.language = selectLanguage.value;
        defaultFilter.limit = selectLimit.value;
        const movies = await fetchMovies();
        displayMovies(movies);
    }
});

searchButton.addEventListener("click", async () => {
    defaultFilter.query_term = searchInput.value.trim();
    defaultFilter.quality = selectQuality.value;
    defaultFilter.genre = selectGenre.value;
    defaultFilter.minimum_rating = minimumRating.value;
    defaultFilter.year = selectYear.value;
    defaultFilter.language = selectLanguage.value;
    defaultFilter.limit = selectLimit.value;
    const movies = await fetchMovies();
    displayMovies(movies);
});

fetchMovies().then(movies => displayMovies(movies));
