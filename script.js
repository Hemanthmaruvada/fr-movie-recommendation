
/* =========================================
   FR. MOVIES - MOVIE DISCOVERY WEBSITE
   API: THE MOVIE DATABASE (TMDB)
========================================= */


/* 1. API CONFIGURATION */

const TMDB_ACCESS_TOKEN = "YOUR_ACTUAL_TOKEN";

const API_BASE = "https://api.themoviedb.org/3";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";

const PLACEHOLDER =
    "https://placehold.co/500x750/17191f/e5ae62?text=Poster+Unavailable";


/* 2. WEBSITE STATE */

let currentMovies = [];
let currentPage = 1;
let currentMode = "popular";
let isLoading = false;
let currentRequest = 0;


/* 3. GENRE DATABASE */

const genres = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Sci-Fi",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western"
};


/* 4. DOM ELEMENTS */

const movieGrid = document.getElementById("movieGrid");

const statusMessage =
    document.getElementById("statusMessage");

const movieCount =
    document.getElementById("movieCount");

const languageFilter =
    document.getElementById("languageFilter");

const genreFilter =
    document.getElementById("genreFilter");

const searchInput =
    document.getElementById("searchInput");


/* 5. SECURITY / HTML TEXT HELPER */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


/* 6. API REQUEST FUNCTION */

async function tmdbFetch(endpoint, params = {}) {

    if (
        !TMDB_ACCESS_TOKEN ||
        TMDB_ACCESS_TOKEN.includes("PASTE_YOUR")
    ) {
        throw new Error(
            "Please add your TMDB API Read Access Token in script.js."
        );
    }

    const url = new URL(API_BASE + endpoint);

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            url.searchParams.set(key, value);
        }
    });

    const response = await fetch(url, {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`
        }
    });

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error(
                "Invalid API token. Check your TMDB API Read Access Token."
            );
        }

        if (response.status === 429) {
            throw new Error(
                "Too many requests. Please wait and try again."
            );
        }

        throw new Error(
            `TMDB request failed (${response.status}).`
        );
    }

    return await response.json();
}


/* 7. POSTER URL */

function posterURL(path) {

    if (!path) {
        return PLACEHOLDER;
    }

    return IMAGE_BASE + path;
}


/* 8. LOAD GENRE FILTERS */

function populateGenres() {

    Object.entries(genres).forEach(([id, name]) => {

        const option = document.createElement("option");

        option.value = id;

        option.textContent = name;

        genreFilter.appendChild(option);

    });

}


/* 9. FILTER MOVIES */

function applyLocalFilters(list) {

    const selectedGenre = genreFilter.value;

    const selectedLanguage = languageFilter.value;

    return list.filter(movie => {

        const genreMatches =
            selectedGenre === "all" ||
            movie.genre_ids?.includes(Number(selectedGenre));

        const languageMatches =
            selectedLanguage === "all" ||
            movie.original_language === selectedLanguage;

        return genreMatches && languageMatches;

    });

}


/* 10. DISPLAY MOVIES */

function displayMovies(list, append = false) {

    const filteredMovies = applyLocalFilters(list);

    if (!append) {
        movieGrid.innerHTML = "";
    }

    if (filteredMovies.length === 0 && !append) {

        movieGrid.innerHTML = `
            <p class="status-message">
                No movies found. Try another search or filter.
            </p>
        `;

        movieCount.textContent = "0 movies";

        return;
    }

    const html = filteredMovies.map(movie => {

        const title = escapeHTML(
            movie.title || movie.original_title || "Untitled"
        );

        const year = movie.release_date
            ? movie.release_date.slice(0, 4)
            : "Year unavailable";

        const language = escapeHTML(
            movie.original_language?.toUpperCase() || "N/A"
        );

        const rating = Number(movie.vote_average || 0).toFixed(1);

        return `

            <article class="movie-card"
                     data-movie-id="${Number(movie.id)}"
                     tabindex="0"
                     role="button"
                     aria-label="View details for ${title}">

                <div class="poster-wrap">

                    <img
                        src="${posterURL(movie.poster_path)}"
                        alt="${title} poster"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='${PLACEHOLDER}'"
                    >

                    <div class="poster-overlay">
                        <span>View Details ↗</span>
                    </div>

                </div>

                <h3>${title}</h3>

                <p class="movie-meta">
                    ${year} · ${language}
                </p>

                <div class="movie-rating">
                    ★ ${rating}/10
                </div>

            </article>

        `;

    }).join("");

    movieGrid.insertAdjacentHTML("beforeend", html);

    movieCount.textContent =
        `${filteredMovies.length} movies displayed`;

}


/* 11. LOAD MOVIES */

async function loadMovies(mode = "popular", append = false) {

    if (isLoading) return;

    if (!append) {
        currentPage = 1;
        currentMovies = [];
        currentRequest++;
        movieGrid.innerHTML = "";
        statusMessage.textContent = "Finding great movies...";
    }

    isLoading = true;

    const requestNumber = currentRequest;

    currentMode = mode;

    const loadMoreButton =
        document.getElementById("loadMoreButton");

    loadMoreButton.disabled = true;

    loadMoreButton.textContent = "Loading...";

    try {

        const language = languageFilter.value;

        const genre = genreFilter.value;

        const params = {
            include_adult: false,
            include_video: false,
            language: "en-US",
            page: currentPage,
            sort_by: "popularity.desc"
        };

        if (language !== "all") {
            params.with_original_language = language;
        }

        if (genre !== "all") {
            params.with_genres = genre;
        }

        if (mode === "top_rated") {

            params.sort_by = "vote_average.desc";
            params["vote_count.gte"] = 50;

        } else if (mode === "now_playing") {

            const today = new Date();

            const past = new Date();
            past.setDate(today.getDate() - 90);

            params["primary_release_date.gte"] =
                past.toISOString().slice(0, 10);

            params["primary_release_date.lte"] =
                today.toISOString().slice(0, 10);

            params.sort_by = "primary_release_date.desc";

        }

        const data = await tmdbFetch("/discover/movie", params);

        if (requestNumber !== currentRequest) return;

        const results = data.results || [];

        if (append) {
            currentMovies.push(...results);
        } else {
            currentMovies = results;
        }

        displayMovies(results, append);

        statusMessage.textContent =
            results.length
                ? "Discover something unforgettable."
                : "No movies found.";

        loadMoreButton.hidden =
            currentPage >= data.total_pages ||
            data.total_pages === 0;

    } catch (error) {

        if (requestNumber === currentRequest) {

            statusMessage.textContent = error.message;

            if (!append) {
                movieGrid.innerHTML = `
                    <p class="status-message">
                        ${escapeHTML(error.message)}
                    </p>
                `;
            }

        }

    } finally {

        if (requestNumber === currentRequest) {
            isLoading = false;
            loadMoreButton.disabled = false;
            loadMoreButton.textContent = "Load More Movies ↓";
        }

    }

}


/* 12. LOAD MORE */

async function loadMoreMovies() {

    if (isLoading) return;

    currentPage++;

    await loadMovies(currentMode, true);

}


/* 13. SEARCH MOVIES */

let searchTimer;

function searchMovies() {

    clearTimeout(searchTimer);

    searchTimer = setTimeout(async () => {

        const query = searchInput.value.trim();

        if (!query) {
            loadMovies("popular");
            return;
        }

        if (isLoading) {
            currentRequest++;
            isLoading = false;
        }

        currentRequest++;

        const requestNumber = currentRequest;

        currentPage = 1;

        movieGrid.innerHTML = "";

        statusMessage.textContent =
            `Searching for "${query}"...`;

        document.getElementById("loadMoreButton").hidden = true;

        try {

            const data = await tmdbFetch("/search/movie", {
                query: query,
                include_adult: false,
                language: "en-US",
                page: 1
            });

            if (requestNumber !== currentRequest) return;

            currentMovies = data.results || [];

            displayMovies(currentMovies);

            statusMessage.textContent =
                `Search results for "${query}"`;

            movieCount.textContent =
                `${applyLocalFilters(currentMovies).length} results`;

        } catch (error) {

            if (requestNumber === currentRequest) {
                statusMessage.textContent = error.message;
            }

        }

    }, 400);

}


/* 14. MOVIE DETAILS */

async function showMovieDetails(movieId) {

    const modal = document.getElementById("movieModal");

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

    document.getElementById("modalTitle").textContent =
        "Loading movie...";

    document.getElementById("modalOverview").textContent =
        "Loading movie information...";

    document.getElementById("modalPoster").src = PLACEHOLDER;

    document.getElementById("modalBackdrop").style.backgroundImage = "";

    document.getElementById("modalMeta").textContent = "";

    document.getElementById("modalRating").textContent = "";

    document.getElementById("modalGenres").innerHTML = "";

    const trailerButton =
        document.getElementById("trailerButton");

    trailerButton.style.display = "none";

    try {

        const movie = await tmdbFetch(
            `/movie/${movieId}`,
            {
                language: "en-US",
                append_to_response: "videos"
            }
        );

        if (!modal.classList.contains("active")) return;

        const title = movie.title || "Untitled";

        document.getElementById("modalTitle").textContent =
            title;

        document.getElementById("modalOverview").textContent =
            movie.overview ||
            "No movie description is available.";

        document.getElementById("modalPoster").src =
            posterURL(movie.poster_path);

        document.getElementById("modalMeta").textContent = [
            movie.release_date || "Release date unavailable",
            movie.original_language?.toUpperCase() || "",
            movie.runtime ? `${movie.runtime} minutes` : ""
        ].filter(Boolean).join(" · ");

        document.getElementById("modalRating").textContent =
            `★ ${Number(movie.vote_average || 0).toFixed(1)}/10`;

        const genreHTML = (movie.genres || [])
            .map(genre => `<span>${escapeHTML(genre.name)}</span>`)
            .join("");

        document.getElementById("modalGenres").innerHTML =
            genreHTML;

        if (movie.backdrop_path) {

            document.getElementById("modalBackdrop").style.backgroundImage =
                `url("${BACKDROP_BASE + movie.backdrop_path}")`;

        }

        /* FIND AN OFFICIAL YOUTUBE TRAILER */

        const videos = movie.videos?.results || [];

        const trailer = videos.find(video =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            video.official === true
        ) || videos.find(video =>
            video.site === "YouTube" &&
            video.type === "Trailer"
        );

        if (trailer && trailer.key) {

            trailerButton.href =
                `https://www.youtube.com/watch?v=${encodeURIComponent(trailer.key)}`;

            trailerButton.textContent = "▶ Watch Trailer";

        } else {

            trailerButton.href =
                "https://www.youtube.com/results?search_query=" +
                encodeURIComponent(title + " official trailer");

            trailerButton.textContent =
                "▶ Find Official Trailer";

        }

        trailerButton.style.display = "inline-flex";

    } catch (error) {

        document.getElementById("modalOverview").textContent =
            error.message;

    }

}


/* 15. CLOSE MODAL */

function closeModal() {

    document.getElementById("movieModal").classList.remove("active");

    document.body.style.overflow = "";

}


/* 16. MOVIE CARD CLICK EVENTS */

movieGrid.addEventListener("click", event => {

    const card = event.target.closest(".movie-card");

    if (card) {
        showMovieDetails(card.dataset.movieId);
    }

});

movieGrid.addEventListener("keydown", event => {

    if (
        event.key === "Enter" ||
        event.key === " "
    ) {

        const card = event.target.closest(".movie-card");

        if (card) {
            event.preventDefault();
            showMovieDetails(card.dataset.movieId);
        }

    }

});


/* 17. KEYBOARD ESCAPE */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* 18. RANDOM RECOMMENDATION */

function recommendMovie() {

    if (currentMovies.length === 0) {

        document.getElementById("recommendResult").textContent =
            "Load some movies first!";

        return;
    }

    const movie = currentMovies[
        Math.floor(Math.random() * currentMovies.length)
    ];

    const result =
        document.getElementById("recommendResult");

    result.innerHTML = `
        <h3>${escapeHTML(movie.title)}</h3>

        <img
            class="recommend-poster"
            src="${posterURL(movie.poster_path)}"
            alt="Movie poster"
        >

        <button class="primary-button"
                onclick="showMovieDetails(${Number(movie.id)})">
            Discover This Movie ↗
        </button>
    `;

}


/* 19. FILTER EVENT LISTENERS */

languageFilter.addEventListener("change", () => {

    if (searchInput.value.trim()) {
        searchMovies();
    } else {
        loadMovies(currentMode);
    }

});

genreFilter.addEventListener("change", () => {

    if (searchInput.value.trim()) {
        searchMovies();
    } else {
        loadMovies(currentMode);
    }

});


/* 20. SEARCH INPUT */

searchInput.addEventListener("input", searchMovies);


/* 21. QUICK FILTER BUTTONS */

document.querySelectorAll(".quick-filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".quick-filter")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

    });

});


/* 22. INITIAL WEBSITE START */

async function initializeWebsite() {

    populateGenres();

    await loadMovies("popular");

}

initializeWebsite();
