const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");
const selectQuality = document.querySelector("#filter-quality");
const selectGenre = document.querySelector("#filter-genre");
const minimumRating = document.querySelector("#filter-rating");
const selectYear = document.querySelector("#filter-year");
const selectLanguage = document.querySelector("#filter-language");
const selectLimit = document.querySelector("#filter-limit");
const loader = document.getElementById('loader-container');



const BASE_URL = "https://movies-api.accel.li/api/v2/";
console.log(BASE_URL);

function showLoader() {
    loader.classList.remove('hidden');
}

function hideLoader() {
    loader.classList.add('hidden');
}

let defaultFilter = {
    query_term: "",
    quality: "all",
    genre: "all",
    minimum_rating: 0,
    year: 0,
    language: "all",
    limit: 20,
    page: 1,
};


const fetchMovies = async () => {

    const queryPara = Object.entries(defaultFilter)
        .map(([key, value]) => `${key}=${value}`)
        .join("&");

    const finalURL = `${BASE_URL}list_movies.json?${queryPara}`;
    let response = await fetch(finalURL);
    let data = await response.json();
    // console.log(data.data.movies);
    return {
        movies: data.data.movies,
        movieCount: data.data.movie_count
    };
};

const paginationCall = (page_number) => {
    defaultFilter.page = page_number
    displayMovies();
}

const range = (start, stop, step) =>
    Array.from(
        { length: Math.ceil((stop - start) / step) },
        (_, i) => start + i * step,
    );

    const createPrevBtn = (currentPage) => {
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.innerHTML = `Prev <i class="fa-solid fa-angles-left"></i>`;

    if (currentPage === 1) {
        prevBtn.disabled = true;
        prevBtn.className = "flex items-center justify-center px-5 py-3 text-sm font-semibold text-zinc-600 cursor-not-allowed";
    } else {
        prevBtn.className = "flex items-center justify-center px-5 py-3 text-sm font-semibold text-white hover:bg-[#282828] transition-colors focus:outline-none";
        prevBtn.addEventListener("click", () => paginationCall(currentPage - 1));
    }

    return prevBtn;
};

const createPageBtn = (page_number, currentPage) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = page_number;

    if (page_number === currentPage) {
        btn.className = "flex items-center justify-center px-5 py-3 text-base font-bold bg-[#6AC045] text-black focus:outline-none";
    } else {
        btn.className = "flex items-center justify-center px-5 py-3 text-sm font-semibold text-white hover:bg-[#282828] transition-colors focus:outline-none";
        btn.addEventListener("click", () => paginationCall(page_number));
    }

    return btn;
};


const createNextBtn = (currentPage, totalPages) => {
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.innerHTML = `Next <i class="fa-solid fa-angles-right"></i>`;

    if (currentPage === totalPages) {
        nextBtn.disabled = true;
        nextBtn.className = "flex items-center justify-center px-5 py-3 text-sm font-semibold text-zinc-600 cursor-not-allowed";
    } else {
        nextBtn.className = "flex items-center justify-center px-5 py-3 text-sm font-semibold text-white hover:bg-[#282828] transition-colors focus:outline-none";
        nextBtn.addEventListener("click", () => paginationCall(currentPage + 1));
    }

    return nextBtn;
};


const displayPagination = (movieCount) => {
    const pagBtn = document.getElementById("pagination");
    pagBtn.innerHTML = "";

    const totalPages = Math.ceil(movieCount / defaultFilter.limit);
    const currentPage = defaultFilter.page || 1;

    const totalBtn = 10;
    let startBtn = Math.max(1, currentPage - 4);
    let endBtn = Math.min(totalPages, startBtn + totalBtn - 1);
    if (endBtn - startBtn + 1 < totalBtn) {
        startBtn = Math.max(1, endBtn - totalBtn + 1);
    }
    const nav = document.createElement("nav");
    nav.className = "inline-flex rounded-lg border border-zinc-800 bg-[#1D1D1D] overflow-hidden shadow-md divide-x divide-zinc-800/40";

    nav.appendChild(createPrevBtn(currentPage));

    const pageNumbers = range(startBtn, endBtn + 1, 1);
    pageNumbers.forEach((page_number) => {
        nav.appendChild(createPageBtn(page_number, currentPage));
    });

    nav.appendChild(createNextBtn(currentPage, totalPages));

    pagBtn.appendChild(nav);
};


const displayMovies = async () => {
    showLoader();
    const { movies, movieCount } = await fetchMovies();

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
                        <a href="detail.html?id=${movie.id}"
                            class="bg-[#6AC045] hover:bg-[#59a339] text-white text-sm font-bold py-2 px-5 rounded transition-colors duration-200 cursor-pointer">
                            View Details
                        </a>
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

    displayPagination(movieCount);
    hideLoader();
}


// document.addEventListener("keydown", async (e) => {
//     if (e.key == "Enter") {
//         defaultFilter.query_term = searchInput.value.trim();
//         defaultFilter.quality = selectQuality.value;
//         defaultFilter.genre = selectGenre.value;
//         defaultFilter.minimum_rating = minimumRating.value;
//         defaultFilter.year = selectYear.value;
//         defaultFilter.language = selectLanguage.value;
//         defaultFilter.limit = selectLimit.value;
//         displayMovies();
//     }
// });

searchButton.addEventListener("click", async () => {
    defaultFilter.query_term = searchInput.value.trim();
    defaultFilter.quality = selectQuality.value;
    defaultFilter.genre = selectGenre.value;
    defaultFilter.minimum_rating = minimumRating.value;
    defaultFilter.year = selectYear.value;
    defaultFilter.language = selectLanguage.value;
    defaultFilter.limit = selectLimit.value;

    displayMovies();


});

displayMovies();