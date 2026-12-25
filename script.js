
const movies = [
    // TELUGU MOVIES
    {name:"Ee Nagaraniki Emaindi",lang:"Telugu",genre:"Comedy",year:2018,rating:"8.0",poster:"https://image.tmdb.org/t/p/w500/"},
    {name:"Sapta Sagaradaache Ello",lang:"Telugu",genre:"Romance",year:2023,rating:"8.2",poster:"https://image.tmdb.org/t/p/w500/"},
    {name:"Anand",lang:"Telugu",genre:"Romance",year:2004,rating:"8.2"},
    {name:"Sri Anjaneyam",lang:"Telugu",genre:"Fantasy",year:2004,rating:"7.2"},
    {name:"C/o Kancharapalem",lang:"Telugu",genre:"Drama",year:2018,rating:"8.8"},
    {name:"Pelli Choopulu",lang:"Telugu",genre:"Romance",year:2016,rating:"8.2"},
    {name:"Jersey",lang:"Telugu",genre:"Drama",year:2019,rating:"8.5"},
    {name:"Hi Nanna",lang:"Telugu",genre:"Romance",year:2023,rating:"8.2"},
    {name:"Sita Ramam",lang:"Telugu",genre:"Romance",year:2022,rating:"8.5"},
    {name:"Ante Sundaraniki",lang:"Telugu",genre:"Comedy",year:2022,rating:"7.6"},
    {name:"Manam",lang:"Telugu",genre:"Fantasy",year:2014,rating:"8.0"},
    {name:"Bommarillu",lang:"Telugu",genre:"Romance",year:2006,rating:"8.2"},
    {name:"Godavari",lang:"Telugu",genre:"Romance",year:2006,rating:"8.0"},
    {name:"Nuvvostanante Nenoddantana",lang:"Telugu",genre:"Romance",year:2005,rating:"7.9"},
    {name:"Mallesham",lang:"Telugu",genre:"Drama",year:2019,rating:"8.0"},
    {name:"Brochevarevarura",lang:"Telugu",genre:"Comedy",year:2019,rating:"8.0"},
    {name:"Rangasthalam",lang:"Telugu",genre:"Drama",year:2018,rating:"8.2"},
    {name:"Eega",lang:"Telugu",genre:"Fantasy",year:2012,rating:"7.7"},
    {name:"Agent Sai Srinivasa Athreya",lang:"Telugu",genre:"Thriller",year:2019,rating:"8.3"},
    {name:"Goodachari",lang:"Telugu",genre:"Thriller",year:2018,rating:"7.8"},
    {name:"Kshanam",lang:"Telugu",genre:"Thriller",year:2016,rating:"8.2"},
    {name:"Awe",lang:"Telugu",genre:"Thriller",year:2018,rating:"7.6"},
    {name:"Vedam",lang:"Telugu",genre:"Drama",year:2010,rating:"8.1"},
    {name:"Mahanati",lang:"Telugu",genre:"Drama",year:2018,rating:"8.4"},
    {name:"Raja Raja Chora",lang:"Telugu",genre:"Comedy",year:2021,rating:"7.4"},
    {name:"Lucky Baskhar",lang:"Telugu",genre:"Drama",year:2024,rating:"8.0"},
    {name:"Kalki 2898 AD",lang:"Telugu",genre:"Sci-Fi",year:2024,rating:"7.1"},
    {name:"Mathu Vadalara",lang:"Telugu",genre:"Thriller",year:2019,rating:"7.9"},
    {name:"Swamy Ra Ra",lang:"Telugu",genre:"Thriller",year:2013,rating:"7.5"},
    {name:"Oohalu Gusagusalade",lang:"Telugu",genre:"Romance",year:2014,rating:"7.7"},

    // ENGLISH MOVIES
    {name:"Interstellar",lang:"English",genre:"Sci-Fi",year:2014,rating:"8.7"},
    {name:"Inception",lang:"English",genre:"Sci-Fi",year:2010,rating:"8.8"},
    {name:"The Shawshank Redemption",lang:"English",genre:"Drama",year:1994,rating:"9.3"},
    {name:"The Green Mile",lang:"English",genre:"Drama",year:1999,rating:"8.6"},
    {name:"The Pursuit of Happyness",lang:"English",genre:"Drama",year:2006,rating:"8.0"},
    {name:"Forrest Gump",lang:"English",genre:"Drama",year:1994,rating:"8.8"},
    {name:"The Prestige",lang:"English",genre:"Thriller",year:2006,rating:"8.5"},
    {name:"Shutter Island",lang:"English",genre:"Thriller",year:2010,rating:"8.2"},
    {name:"The Dark Knight",lang:"English",genre:"Action",year:2008,rating:"9.0"},
    {name:"Fight Club",lang:"English",genre:"Drama",year:1999,rating:"8.8"},
    {name:"Good Will Hunting",lang:"English",genre:"Drama",year:1997,rating:"8.3"},
    {name:"The Truman Show",lang:"English",genre:"Drama",year:1998,rating:"8.2"},
    {name:"Dead Poets Society",lang:"English",genre:"Drama",year:1989,rating:"8.1"},
    {name:"Whiplash",lang:"English",genre:"Drama",year:2014,rating:"8.5"},
    {name:"La La Land",lang:"English",genre:"Romance",year:2016,rating:"8.0"},
    {name:"About Time",lang:"English",genre:"Romance",year:2013,rating:"7.8"},
    {name:"The Notebook",lang:"English",genre:"Romance",year:2004,rating:"7.8"},
    {name:"The Conjuring",lang:"English",genre:"Thriller",year:2013,rating:"7.5"},
    {name:"A Quiet Place",lang:"English",genre:"Thriller",year:2018,rating:"7.5"},
    {name:"Se7en",lang:"English",genre:"Thriller",year:1995,rating:"8.6"},
    {name:"The Matrix",lang:"English",genre:"Sci-Fi",year:1999,rating:"8.7"},
    {name:"Arrival",lang:"English",genre:"Sci-Fi",year:2016,rating:"7.9"},
    {name:"The Martian",lang:"English",genre:"Sci-Fi",year:2015,rating:"8.0"},
    {name:"Coco",lang:"English",genre:"Fantasy",year:2017,rating:"8.4"},
    {name:"The Grand Budapest Hotel",lang:"English",genre:"Comedy",year:2014,rating:"8.1"}
];

const grid = document.getElementById("movieGrid");


const posterCache = new Map();



// Movie information cache
const movieInfoCache = new Map();

const fallbackPoster =
    "https://placehold.co/400x600/191919/e6a23c?text=Poster+Unavailable";

// Fetch movie information from Wikipedia
async function fetchMovieInfo(movie) {

    if (movieInfoCache.has(movie.name)) {
        return movieInfoCache.get(movie.name);
    }

    try {
        const params = new URLSearchParams({
            action: "query",
            generator: "search",
            gsrsearch: movie.name + " film",
            gsrnamespace: "0",
            gsrlimit: "5",
            prop: "pageimages|extracts",
            exintro: "1",
            explaintext: "1",
            piprop: "thumbnail",
            pithumbsize: "500",
            format: "json",
            origin: "*"
        });

        const response = await fetch(
            "https://en.wikipedia.org/w/api.php?" + params
        );

        if (!response.ok) {
            throw new Error("Wikipedia API error");
        }

        const data = await response.json();

        const pages = Object.values(data.query?.pages || {});

        const page = pages.find(p => p.thumbnail?.source && p.extract)
            || pages.find(p => p.extract)
            || pages[0];

        const info = {
            poster: page?.thumbnail?.source || fallbackPoster,
            description: page?.extract ||
                "Movie information is currently unavailable. Please try again later."
        };

        movieInfoCache.set(movie.name, info);

        return info;

    } catch (error) {
        console.error("Movie information error:", error);

        return {
            poster: fallbackPoster,
            description: "Unable to load movie information. Please try again later."
        };
    }
}


// Display movies
function displayMovies() {

    const search = document.getElementById("searchInput").value.toLowerCase();
    const language = document.getElementById("languageFilter").value;
    const genre = document.getElementById("genreFilter").value;

    const filtered = movies.filter(movie => {

        return movie.name.toLowerCase().includes(search) &&
            (language === "All" || movie.lang === language) &&
            (genre === "All" || movie.genre === genre);

    });

    document.getElementById("resultCount").textContent =
        `Showing ${filtered.length} movies`;

    if (filtered.length === 0) {
        grid.innerHTML = "<p>No movies found!</p>";
        return;
    }

    grid.innerHTML = filtered.map(movie => `

        <div class="movie-card" data-movie="${movie.name}">

            <img
                src="${fallbackPoster}"
                data-poster="${movie.name}"
                alt="${movie.name} poster"
                loading="lazy"
            >

            <div class="movie-info">

                <h3>${movie.name}</h3>

                <p>${movie.lang} · ${movie.genre}</p>

                <p>${movie.year}</p>

                <div class="rating">
                    ★ ${movie.rating}/10
                </div>

                <p>Click to know more →</p>

            </div>
        </div>

    `).join("");

    loadMoviePosters(filtered);
}


// Load movie posters in small batches
async function loadMoviePosters(filtered) {

    for (let i = 0; i < filtered.length; i += 5) {

        const batch = filtered.slice(i, i + 5);

        await Promise.all(batch.map(async movie => {

            const info = await fetchMovieInfo(movie);

            const img = [...document.querySelectorAll("[data-poster]")]
                .find(el => el.dataset.poster === movie.name);

            if (img && info.poster !== fallbackPoster) {
                img.src = info.poster;
            }

        }));
    }
}


// Movie details popup
async function showMovieDetails(movieName) {

    const movie = movies.find(m => m.name === movieName);

    if (!movie) return;

    const modal = document.getElementById("movieModal");

    modal.classList.add("active");

    document.getElementById("modalTitle").textContent = movie.name;

    document.getElementById("modalMeta").textContent =
        `${movie.year} | ${movie.lang} | ${movie.genre}`;

    document.getElementById("modalRating").textContent =
        `★ ${movie.rating}/10`;

    document.getElementById("modalPoster").src = fallbackPoster;

    document.getElementById("modalDescription").textContent =
        "Loading movie information...";

    const info = await fetchMovieInfo(movie);

    // Don't update if another movie has been opened
    if (!modal.classList.contains("active") ||
        document.getElementById("modalTitle").textContent !== movie.name) {
        return;
    }

    document.getElementById("modalPoster").src = info.poster;

    document.getElementById("modalDescription").textContent =
        info.description;
}


// Click movie card to open details
grid.addEventListener("click", function(event) {

    const card = event.target.closest(".movie-card");

    if (card) {
        showMovieDetails(card.dataset.movie);
    }

});


// Close popup
function closeMovieModal() {

    document.getElementById("movieModal").classList.remove("active");

}


// Close when clicking outside popup
document.getElementById("movieModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeMovieModal();
    }

});


// Featured movie search
function searchFeatured(name) {

    document.getElementById("searchInput").value = name;

    document.getElementById("languageFilter").value = "All";

    document.getElementById("genreFilter").value = "All";

    displayMovies();

    document.getElementById("movies").scrollIntoView({
        behavior: "smooth"
    });

}


// Random movie recommendation
function randomMovie() {

    const movie = movies[Math.floor(Math.random() * movies.length)];

    document.getElementById("randomResult").innerHTML = `
        <h3>✦ ${movie.name}</h3>
        <p>${movie.lang} | ${movie.genre} | ${movie.year}</p>
        <p>★ ${movie.rating}/10</p>
        <button onclick="showMovieDetails('${movie.name.replace(/'/g, "\\'")}')">
            View Movie Details
        </button>
    `;

}


// Initial display
displayMovies();

// Load featured movie posters too
async function loadFeaturedPosters() {
    const featured = [
        { name: "Ee Nagaraniki Emaindi", selector: ".ene" },
        { name: "Sapta Sagaradaache Ello", selector: ".sapta" },
        { name: "Anand", selector: ".anand" },
        { name: "Sri Anjaneyam", selector: ".anjaneyam" }
    ];

    for (const item of featured) {
        const poster = await fetchMoviePoster(item.name);
        const element = document.querySelector(item.selector);

        if (poster && element) {
            element.style.backgroundImage = `url("${poster}")`;
        }
    }
}

loadFeaturedPosters();


    document.getElementById("resultCount").textContent =
        `Showing ${filtered.length} movies`;

    if (filtered.length === 0) {
        grid.innerHTML = "<p>No movies found. Try another search!</p>";
        return;
    }

    grid.innerHTML = filtered.map(movie => `
        <div class="movie-card">
            <img src="${getPoster(movie)}"
                 alt="${movie.name} poster"
                 loading="lazy"
                 onerror="this.src='https://placehold.co/400x600/191919/e6a23c?text=Movie+Poster'">

            <div class="movie-info">
                <h3>${movie.name}</h3>
                <p>${movie.lang} · ${movie.genre}</p>
                <p>${movie.year}</p>
                <div class="rating">★ ${movie.rating}/10</div>
            </div>
        </div>
    `).join("");
}

function randomMovie() {
    const randomIndex = Math.floor(Math.random() * movies.length);
    const movie = movies[randomIndex];

    document.getElementById("randomResult").innerHTML = `
        <h3>✦ ${movie.name}</h3>
        <p>${movie.lang} | ${movie.genre} | ${movie.year}</p>
        <p>IMDb-style rating: ★ ${movie.rating}/10</p>
    `;

    document.getElementById("randomResult").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function searchFeatured(name) {
    document.getElementById("searchInput").value = name;
    document.getElementById("languageFilter").value = "All";
    document.getElementById("genreFilter").value = "All";
    displayMovies();

    document.getElementById("movies").scrollIntoView({
        behavior: "smooth"
    });
}

displayMovies();
