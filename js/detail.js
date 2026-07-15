const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");
const BASE_URL = "https://movies-api.accel.li/api/v2/movie_details.json";
const detailUrl = `${BASE_URL}?movie_id=${movieId}&with_images=true&with_cast=true`;
// console.log(detailUrl);
const movie_suggestionURL = "https://movies-api.accel.li/api/v2/movie_suggestions.json";
const similarMoviesURL = `${movie_suggestionURL}?movie_id=${movieId}`;


const fetchMovie = async () => {
    let response = await fetch(detailUrl);
    let data = await response.json();
    return data.data.movie;
}

const fetchMovieSuggestion = async () => {
    let response = await fetch(similarMoviesURL);
    let data = await response.json();
    return data.data.movies;
}

const displayMovie = async () => {
    const movie = await fetchMovie();
    document.getElementById("movie_title").textContent = movie.title_long;
    document.getElementById("movie_poster").src = movie.large_cover_image;
    document.getElementById("movie_category").textContent = movie.genres[0];
    document.getElementById("movie_likes").textContent = movie.like_count;
    document.getElementById("movie_rating").textContent = movie.rating;
    document.getElementById("movie_summary").textContent = movie.description_full;

    const trailerUrl = `https://www.youtube.com/watch?v=${movie.yt_trailer_code}`;
    const trailerDiv = document.getElementById("movie_trailer");
    trailerDiv.style.backgroundImage = `url(${movie.background_image_original})`;
    trailerDiv.addEventListener("click", () => {
        window.open(trailerUrl, "_blank");
    });

    document.getElementById("trailer_img1").src = movie.medium_screenshot_image1
    document.getElementById("trailer_img2").src = movie.medium_screenshot_image2
    const castContainer = document.getElementById("cast_list");
    castContainer.innerHTML = "";

    movie.cast.forEach((member) => {
        const castItem = document.createElement("div");
        castItem.className = "flex items-center gap-3 border-b border-zinc-800 py-3";


        const roleText = member.character_name && member.character_name.trim() !== ""
            ? member.character_name
            : "";
        castItem.innerHTML = `
            <div class="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-zinc-700">
                <img src="https://placehold.co/40x40" alt="${member.name}" class="h-full w-full object-cover">
            </div>
            <p class="text-sm">
                <span class="cursor-pointer font-medium text-white hover:underline">${member.name}</span>
                <span class="text-zinc-500">as</span>
                <span class="font-medium text-zinc-300">${roleText}</span>
            </p>
        `;

        castContainer.appendChild(castItem);
    });

}

const displaySimilarMovies = async () => {
    const suggestion = await fetchMovieSuggestion();
    document.getElementById("suggestion1").src = suggestion[0].medium_cover_image;
    document.getElementById("suggestion2").src = suggestion[1].medium_cover_image;
    document.getElementById("suggestion3").src = suggestion[2].medium_cover_image;
    document.getElementById("suggestion4").src = suggestion[3].medium_cover_image;
}

displayMovie();
displaySimilarMovies(); 
