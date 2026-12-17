const API_KEY = "3cb3396d";

const movieModal = document.getElementById("movieModal");
const modalDetails = movieModal
    ? movieModal.querySelector("#movieModalDetails")
    : document.getElementById("movieDetails");

const refs = {
    searchInput: document.getElementById("searchInput"),
    searchBtn: document.getElementById("searchBtn"),
    filterBox: document.querySelector(".filter-box"),
    typeFilter: document.getElementById("typeFilter"),
    industryFilter: document.getElementById("industryFilter"),
    sortFilter: document.getElementById("sortFilter"),
    movieContainer: document.getElementById("movieContainer"),
    movieDetails: document.getElementById("movieDetails"),
    trendingContainer: document.getElementById("trendingContainer"),
    watchlistContainer: document.getElementById("watchlistContainer"),
    watchlistSearch: document.getElementById("watchlistSearch"),
    clearWatchlistBtn: document.getElementById("clearWatchlist"),
    watchlistCount: document.getElementById("watchlistCount"),
    heroSection: document.getElementById("heroSection"),
    heroTitle: document.getElementById("heroTitle"),
    heroMeta: document.getElementById("heroMeta"),
    heroDescription: document.getElementById("heroDescription"),
    heroDetailsBtn: document.getElementById("heroDetailsBtn"),
    heroPrev: document.getElementById("heroPrev"),
    heroNext: document.getElementById("heroNext"),
    heroDots: document.getElementById("heroDots"),
    relatedMovies: document.getElementById("relatedMovies"),
    backToTop: document.getElementById("backToTop")
};

const state = {
    currentMovies: [],
    featuredMovies: ["Avengers", "Batman", "Spider-Man", "Interstellar", "Inception"],
    featuredIndex: 0,
    featuredMovie: null
};

const industryCatalogTerms = {
    bollywood: ["3 Idiots", "Dangal", "PK", "Lagaan", "Gully Boy", "Queen", "Padmaavat", "Taare Zameen Par", "Chhichhore", "Andhadhun", "Jawan", "Pathaan"],
    kollywood: ["Vikram", "Kaithi", "Master", "Jailer", "Mersal", "96", "Bigil", "Ponniyin Selvan", "Leo", "Doctor", "Theeran Adhigaaram Ondru", "Velaiyilla Pattadhari"],
    malayalam: ["Premam", "Drishyam", "Lucifer", "Bangalore Days", "Ayyappanum Koshiyum", "The Great Indian Kitchen", "Kumbalangi Nights", "Bheeshma Parvam", "Kireedam", "Charlie", "Oru Vadakkan Veeragatha", "Manichitrathazhu"],
    kannada: ["Kantara", "Mungaru Male", "Ulidavaru Kandanthe", "Rajakumara", "Mufti", "KGF: Chapter 1", "KGF: Chapter 2", "777 Charlie", "Lucia", "Love Mocktail", "Kirataka", "Vikrant Rona"],
    telugu: ["Baahubali", "RRR", "Pushpa", "Arjun Reddy", "Sita Ramam", "Karthikeya", "Ala Vaikunthapurramuloo", "Mahanati", "F2", "Bahubali 2", "Evaru", "Majili", "Jathi Ratnalu", "Varudu"]
};

const fallbackMovieCatalog = [
    { imdbID: "fallback-bollywood-1", Title: "3 Idiots", Year: "2009", Type: "movie", Poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=80", Genre: "Comedy, Drama", Language: "Hindi", Country: "India", imdbRating: "8.4", Plot: "A laugh-out-loud story about friendship, ambition, and the pressure of success." },
    { imdbID: "fallback-bollywood-2", Title: "Dangal", Year: "2016", Type: "movie", Poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80", Genre: "Action, Drama", Language: "Hindi", Country: "India", imdbRating: "8.4", Plot: "A father’s dream and a family’s struggle become an unforgettable sports drama." },
    { imdbID: "fallback-bollywood-3", Title: "PK", Year: "2014", Type: "movie", Poster: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=700&q=80", Genre: "Comedy, Drama", Language: "Hindi", Country: "India", imdbRating: "8.1", Plot: "A quirky outsider challenges the beliefs and traditions of society." },
    { imdbID: "fallback-bollywood-4", Title: "Lagaan", Year: "2001", Type: "movie", Poster: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Sport", Language: "Hindi", Country: "India", imdbRating: "8.1", Plot: "A village turns a cricket match into a battle for dignity and pride." },
    { imdbID: "fallback-bollywood-5", Title: "Gully Boy", Year: "2019", Type: "movie", Poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Music", Language: "Hindi", Country: "India", imdbRating: "8.2", Plot: "A street poet finds his voice and transforms his life through music." },
    { imdbID: "fallback-kollywood-1", Title: "Vikram", Year: "2022", Type: "movie", Poster: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=700&q=80", Genre: "Action, Crime", Language: "Tamil", Country: "India", imdbRating: "7.8", Plot: "A maverick cop and a daring mission raise the stakes in a gripping thriller." },
    { imdbID: "fallback-kollywood-2", Title: "Kaithi", Year: "2019", Type: "movie", Poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=700&q=80", Genre: "Action, Thriller", Language: "Tamil", Country: "India", imdbRating: "7.8", Plot: "A hardened prisoner is forced into a tense chase through the night." },
    { imdbID: "fallback-kollywood-3", Title: "Master", Year: "2021", Type: "movie", Poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=700&q=80", Genre: "Action, Drama", Language: "Tamil", Country: "India", imdbRating: "7.3", Plot: "A charismatic teacher and an ex-con front a powerful clash of ideals." },
    { imdbID: "fallback-kollywood-4", Title: "96", Year: "2018", Type: "movie", Poster: "https://images.unsplash.com/photo-1529344519821-5f3f7d0f1c2b?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Romance", Language: "Tamil", Country: "India", imdbRating: "8.6", Plot: "A reunion unfolds in a bittersweet story of nostalgia and lost love." },
    { imdbID: "fallback-kollywood-5", Title: "Leo", Year: "2023", Type: "movie", Poster: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80", Genre: "Action, Thriller", Language: "Tamil", Country: "India", imdbRating: "7.5", Plot: "An action-packed narrative of danger, revenge, and survival." },
    { imdbID: "fallback-malayalam-1", Title: "Premam", Year: "2015", Type: "movie", Poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Romance", Language: "Malayalam", Country: "India", imdbRating: "8.3", Plot: "A coming-of-age tale filled with youthful charm, longing, and warm emotion." },
    { imdbID: "fallback-malayalam-2", Title: "Drishyam", Year: "2013", Type: "movie", Poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80", Genre: "Crime, Drama", Language: "Malayalam", Country: "India", imdbRating: "8.2", Plot: "A family’s quiet life begins to unravel under the pressure of a crime mystery." },
    { imdbID: "fallback-malayalam-3", Title: "Lucifer", Year: "2019", Type: "movie", Poster: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80", Genre: "Action, Crime", Language: "Malayalam", Country: "India", imdbRating: "7.5", Plot: "A charismatic political leader enters a deadly game of power and survival." },
    { imdbID: "fallback-malayalam-4", Title: "Bangalore Days", Year: "2014", Type: "movie", Poster: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=700&q=80", Genre: "Comedy, Drama", Language: "Malayalam", Country: "India", imdbRating: "8.1", Plot: "A warm and relatable story of friendship, love, and life in the city." },
    { imdbID: "fallback-malayalam-5", Title: "Kumbalangi Nights", Year: "2019", Type: "movie", Poster: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Family", Language: "Malayalam", Country: "India", imdbRating: "8.4", Plot: "A powerful family story about love, conflict, and healing in a coastal town." },
    { imdbID: "fallback-kannada-1", Title: "Kantara", Year: "2022", Type: "movie", Poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=700&q=80", Genre: "Adventure, Drama", Language: "Kannada", Country: "India", imdbRating: "8.0", Plot: "A deeply rooted folk story about tradition, belief, and survival." },
    { imdbID: "fallback-kannada-2", Title: "777 Charlie", Year: "2022", Type: "movie", Poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=700&q=80", Genre: "Adventure, Drama", Language: "Kannada", Country: "India", imdbRating: "8.4", Plot: "A moving story of friendship, healing, and companionship with an unlikely partner." },
    { imdbID: "fallback-kannada-3", Title: "KGF: Chapter 1", Year: "2018", Type: "movie", Poster: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80", Genre: "Action, Crime", Language: "Kannada", Country: "India", imdbRating: "8.2", Plot: "A gritty rise-to-power story set against a world of power and ambition." },
    { imdbID: "fallback-kannada-4", Title: "Mufti", Year: "2017", Type: "movie", Poster: "https://images.unsplash.com/photo-1529344519821-5f3f7d0f1c2b?auto=format&fit=crop&w=700&q=80", Genre: "Action, Crime", Language: "Kannada", Country: "India", imdbRating: "7.6", Plot: "A tense, stylish thriller about betrayal and survival." },
    { imdbID: "fallback-kannada-5", Title: "Lucia", Year: "2013", Type: "movie", Poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Thriller", Language: "Kannada", Country: "India", imdbRating: "7.7", Plot: "An imaginative film weaving dreams, identity, and reality." },
    { imdbID: "fallback-telugu-1", Title: "Baahubali", Year: "2015", Type: "movie", Poster: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=700&q=80", Genre: "Action, Drama", Language: "Telugu", Country: "India", imdbRating: "8.1", Plot: "An epic tale of power, conflict, and destiny across kingdoms." },
    { imdbID: "fallback-telugu-2", Title: "RRR", Year: "2022", Type: "movie", Poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=80", Genre: "Action, Drama", Language: "Telugu", Country: "India", imdbRating: "7.8", Plot: "Two rebels forge an unforgettable journey of courage and resistance." },
    { imdbID: "fallback-telugu-3", Title: "Pushpa", Year: "2021", Type: "movie", Poster: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=700&q=80", Genre: "Action, Drama", Language: "Telugu", Country: "India", imdbRating: "7.6", Plot: "A red sandalwood smuggler rises through sheer will and tough survival." },
    { imdbID: "fallback-telugu-4", Title: "Arjun Reddy", Year: "2017", Type: "movie", Poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80", Genre: "Action, Drama", Language: "Telugu", Country: "India", imdbRating: "7.8", Plot: "A deeply emotional story of love, conflict, and self-destruction." },
    { imdbID: "fallback-telugu-5", Title: "Sita Ramam", Year: "2022", Type: "movie", Poster: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=700&q=80", Genre: "Drama, Romance", Language: "Telugu", Country: "India", imdbRating: "8.3", Plot: "A tender romance unfolds across distance, memory, and destiny." }
];

const industryLanguageMap = {
    bollywood: { language: "hindi", label: "Bollywood" },
    kollywood: { language: "tamil", label: "Kollywood" },
    malayalam: { language: "malayalam", label: "Malayalam" },
    kannada: { language: "kannada", label: "Kannada" },
    telugu: { language: "telugu", label: "Telugu" }
};

const relatedMovieLibrary = {
    action: ["The Batman", "John Wick", "Top Gun: Maverick", "Mission: Impossible", "KGF", "RRR", "Baahubali"],
    adventure: ["Avatar", "Indiana Jones", "The Avengers", "Jurassic World", "Kantara", "Pushpa"],
    drama: ["3 Idiots", "The Shawshank Redemption", "Drishyam", "Premam", "Dangal", "The Great Indian Kitchen"],
    romance: ["The Notebook", "Titanic", "Dilwale Dulhania Le Jayenge", "Bangalore Days", "Ala Vaikunthapurramuloo", "Sita Ramam"],
    comedy: ["The Hangover", "Housefull", "The Grand Budapest Hotel", "Jathi Ratnalu", "F2", "The Intern"],
    thriller: ["Inception", "Shutter Island", "Lucifer", "Karthikeya", "Evaru", "Arjun Reddy"],
    sci: ["Interstellar", "Arrival", "Dune", "Avatar", "Ala Vaikunthapurramuloo", "The Matrix"],
    animation: ["Toy Story", "Frozen", "Spider-Man: Into the Spider-Verse", "Encanto", "Minions"],
    fantasy: ["Harry Potter", "Avatar", "Baahubali", "Kantara", "RRR"]
};

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function getWatchlist() {
    try {
        return JSON.parse(localStorage.getItem("watchlist")) || [];
    } catch (error) {
        return [];
    }
}

function setWatchlist(list) {
    localStorage.setItem("watchlist", JSON.stringify(list));
}

function updateWatchlistCount() {
    const watchlist = getWatchlist();
    refs.watchlistCount.textContent = String(watchlist.length);
}

function sortMovies(movies) {
    const sortedMovies = [...movies];
    const sortValue = refs.sortFilter.value;

    if (sortValue === "title") {
        sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortValue === "year-new") {
        sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
    } else if (sortValue === "year-old") {
        sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
    }

    return sortedMovies;
}

function getFilteredMovies(movies) {
    const selectedType = (refs.typeFilter.value || "").toLowerCase();
    let filteredMovies = [...movies];

    if (selectedType) {
        filteredMovies = filteredMovies.filter((movie) => {
            const movieType = (movie.Type || "").toLowerCase();
            return movieType === selectedType;
        });
    }

    return sortMovies(filteredMovies);
}

function getFallbackMovies(searchText = "", type = "", industry = "") {
    const query = (searchText || "").trim().toLowerCase();
    const selectedType = (type || "").toLowerCase();
    const selectedIndustry = (industry || "").toLowerCase();

    let filtered = [...fallbackMovieCatalog];

    if (selectedIndustry) {
        filtered = filtered.filter((movie) => {
            const language = (movie.Language || "").toLowerCase();
            const industryKey = selectedIndustry.toLowerCase();
            return (
                (industryKey === "bollywood" && language.includes("hindi")) ||
                (industryKey === "kollywood" && language.includes("tamil")) ||
                (industryKey === "malayalam" && language.includes("malayalam")) ||
                (industryKey === "kannada" && language.includes("kannada")) ||
                (industryKey === "telugu" && language.includes("telugu"))
            );
        });
    }

    if (query) {
        filtered = filtered.filter((movie) => {
            const title = (movie.Title || "").toLowerCase();
            const language = (movie.Language || "").toLowerCase();
            const genre = (movie.Genre || "").toLowerCase();
            return title.includes(query) || language.includes(query) || genre.includes(query);
        });
    }

    if (selectedType) {
        filtered = filtered.filter((movie) => (movie.Type || "").toLowerCase() === selectedType);
    }

    return filtered.slice(0, 12);
}

async function filterByIndustry(movies, selectedIndustry = refs.industryFilter.value) {
    const industry = selectedIndustry || refs.industryFilter.value;
    if (!industry) return movies;

    if (!movies || !movies.length) {
        return getFallbackMovies("", "", industry);
    }

    const fallbackRows = getFallbackMovies("", "", industry);
    if (movies.every((movie) => !movie.Language && !movie.Country)) {
        const titleMap = new Map(fallbackRows.map((movie) => [movie.Title.toLowerCase(), movie]));
        return movies.filter((movie) => titleMap.has((movie.Title || "").toLowerCase()));
    }

    const industryConfig = industryLanguageMap[industry];
    if (!industryConfig) return movies;

    const language = industryConfig.language;
    const details = await Promise.all(
        movies.map(async (movie) => {
            try {
                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(movie.imdbID)}`);
                if (!response.ok) {
                    return null;
                }
                return await response.json();
            } catch (error) {
                return null;
            }
        })
    );

    const filtered = details
        .filter((movie) => {
            if (!movie || movie.Response === "False") return false;

            const languages = (movie.Language || "").toLowerCase();
            const country = (movie.Country || "").toLowerCase();
            const languageMatches = languages.includes(language);
            const isIndianProduction = country.includes("india");
            return languageMatches && isIndianProduction;
        })
        .map((movie) => ({
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Type: movie.Type,
            Poster: movie.Poster,
            imdbRating: movie.imdbRating
        }));

    return filtered.length ? filtered : fallbackRows;
}

async function searchMoviePages(searchTerms, type, pageCount) {
    const requests = searchTerms.flatMap((searchTerm) => (
        Array.from({ length: pageCount }, (_, index) => {
            let url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${index + 1}`;

            if (type) {
                url += `&type=${type}`;
            }

            return fetch(url).then((response) => response.json());
        })
    ));

    const responses = await Promise.all(requests);
    const uniqueMovies = new Map();

    responses.forEach((data) => {
        (data.Search || []).forEach((movie) => {
            uniqueMovies.set(movie.imdbID, movie);
        });
    });

    return [...uniqueMovies.values()];
}

function displayMovies(movies) {
    state.currentMovies = movies;
    const visibleMovies = getFilteredMovies(movies);
    refs.movieContainer.innerHTML = "";

    if (!visibleMovies.length) {
        refs.movieContainer.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h2>No Movies Found</h2>
                <p>Try a different search term or filter.</p>
            </div>
        `;
        return;
    }

    visibleMovies.forEach((movie) => {
        const poster = movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/500x750?text=No+Poster";

        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <div class="poster-wrapper">
                <img src="${poster}" alt="${escapeHtml(movie.Title)}">
                <div class="movie-overlay">
                    <button class="view-btn" onclick="getMovieDetails('${movie.imdbID}')">View Details</button>
                </div>
            </div>

            <div class="details-info">
                <h2>${escapeHtml(movie.Title)}</h2>

                <div class="movie-meta">
                    <span class="rating-badge">⭐ ${movie.imdbRating && movie.imdbRating !== "N/A" ? movie.imdbRating : "N/A"}</span>
                    <span class="year-badge">📅 ${movie.Year || "N/A"}</span>
                    <span class="type-badge">🎬 ${movie.Type || "N/A"}</span>
                </div>

                <div class="card-buttons">
                    <button class="details-btn" onclick="getMovieDetails('${movie.imdbID}')">More Details →</button>
                    <button class="watchlist-btn" onclick="addToWatchlist('${movie.imdbID}')">❤️</button>
                </div>
            </div>
        `;

        refs.movieContainer.appendChild(card);
    });
}

async function searchMovies() {
    const industry = refs.industryFilter.value;
    const industrySearchTerms = {
        bollywood: "Bollywood",
        kollywood: "Tamil",
        malayalam: "Malayalam",
        kannada: "Kannada",
        telugu: "Telugu"
    };
    const movieName = refs.searchInput.value.trim() || industrySearchTerms[industry];

    if (!movieName) {
        refs.movieContainer.innerHTML = "<p>Please enter a movie name or choose an industry 🔍</p>";
        return;
    }

    refs.movieContainer.innerHTML = `
        <div class="loading">
            <div class="loader"></div>
            <p>Finding amazing movies...</p>
        </div>
    `;

    try {
        const type = refs.typeFilter.value;
        const hasTitleSearch = refs.searchInput.value.trim() !== "";
        const searchTerms = hasTitleSearch ? [movieName] : (industryCatalogTerms[industry] || [movieName]);
        const pageCount = hasTitleSearch ? 1 : 2;
        const fallbackQuery = hasTitleSearch ? movieName : "";
        let movies = await searchMoviePages(searchTerms, type, pageCount);

        if (!movies.length) {
            movies = getFallbackMovies(fallbackQuery, type, industry);
        }

        if (!movies.length) {
            refs.movieContainer.innerHTML = `
                <div class="no-results">
                    <div class="no-results-icon">🔍</div>
                    <h2>No Movies Found</h2>
                    <p>We couldn't find any movies matching <strong>${escapeHtml(movieName)}</strong>.</p>
                    <p>Try another movie title.</p>
                </div>
            `;
            return;
        }

        const industryMovies = await filterByIndustry(movies, industry);
        displayMovies(industryMovies.length ? industryMovies : movies);
    } catch (error) {
        console.error(error);
        const fallbackMovies = getFallbackMovies(refs.searchInput.value.trim() || "", refs.typeFilter.value, refs.industryFilter.value);
        if (fallbackMovies.length) {
            displayMovies(fallbackMovies);
            return;
        }

        refs.movieContainer.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">⚠️</div>
                <h2>Something went wrong</h2>
                <p>We couldn't connect to the movie service.</p>
                <p>Please check your internet connection and try again.</p>
            </div>
        `;
    }
}

async function getMovieDetails(imdbID) {
    const fallbackMovie = fallbackMovieCatalog.find((movie) => movie.imdbID === imdbID);

    if (!movieModal || !modalDetails) {
        const detailsSection = refs.movieDetails;
        if (!detailsSection) return;

        detailsSection.innerHTML = `
            <div class="loading">
                <div class="loader"></div>
                <p>Loading movie details...</p>
            </div>
        `;

        try {
            const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
            const response = await fetch(url);
            const movie = await response.json();

            if (movie.Response === "False") {
                if (fallbackMovie) {
                    detailsSection.innerHTML = `
                        <div class="details-card">
                            <img src="${fallbackMovie.Poster || "https://via.placeholder.com/280x420?text=No+Poster"}" alt="${escapeHtml(fallbackMovie.Title)}">
                            <div class="details-info">
                                <h2>${escapeHtml(fallbackMovie.Title)}</h2>
                                <p>⭐ IMDb Rating: ${fallbackMovie.imdbRating}</p>
                                <p>📅 Year: ${fallbackMovie.Year}</p>
                                <p>🎭 Genre: ${fallbackMovie.Genre}</p>
                                <p>📝 ${fallbackMovie.Plot}</p>
                                <button onclick="addToWatchlist('${fallbackMovie.imdbID}')">❤️ Add to Watchlist</button>
                            </div>
                        </div>
                    `;
                } else {
                    detailsSection.innerHTML = "<p>Movie details not found.</p>";
                }
                return;
            }

            detailsSection.innerHTML = `
                <div class="details-card">
                    <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/280x420?text=No+Poster"}" alt="${escapeHtml(movie.Title)}">
                    <div class="details-info">
                        <h2>${escapeHtml(movie.Title)}</h2>
                        <p>⭐ IMDb Rating: ${movie.imdbRating}</p>
                        <p>📅 Year: ${movie.Year}</p>
                        <p>🎭 Genre: ${movie.Genre}</p>
                        <p>🎬 Director: ${movie.Director}</p>
                        <p>👤 Actors: ${movie.Actors}</p>
                        <p>⏱️ Runtime: ${movie.Runtime}</p>
                        <p>📝 ${movie.Plot}</p>
                        <button onclick="addToWatchlist('${movie.imdbID}')">❤️ Add to Watchlist</button>
                    </div>
                </div>
            `;
        } catch (error) {
            console.error(error);
            if (fallbackMovie) {
                detailsSection.innerHTML = `
                    <div class="details-card">
                        <img src="${fallbackMovie.Poster || "https://via.placeholder.com/280x420?text=No+Poster"}" alt="${escapeHtml(fallbackMovie.Title)}">
                        <div class="details-info">
                            <h2>${escapeHtml(fallbackMovie.Title)}</h2>
                            <p>⭐ IMDb Rating: ${fallbackMovie.imdbRating}</p>
                            <p>📅 Year: ${fallbackMovie.Year}</p>
                            <p>🎭 Genre: ${fallbackMovie.Genre}</p>
                            <p>📝 ${fallbackMovie.Plot}</p>
                            <button onclick="addToWatchlist('${fallbackMovie.imdbID}')">❤️ Add to Watchlist</button>
                        </div>
                    </div>
                `;
            } else {
                detailsSection.innerHTML = "<p>Unable to load movie details.</p>";
            }
        }

        return;
    }

    movieModal.style.display = "flex";
    modalDetails.innerHTML = `
        <div class="loading">
            <div class="loader"></div>
            <p>Loading movie details...</p>
        </div>
    `;

    try {
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
        const response = await fetch(url);
        const movie = await response.json();

        if (movie.Response === "False") {
            if (fallbackMovie) {
                modalDetails.innerHTML = `
                    <div class="movie-details-container">
                        <img src="${fallbackMovie.Poster || "https://via.placeholder.com/280x420?text=No+Poster"}" alt="${escapeHtml(fallbackMovie.Title)}">
                        <div class="movie-details-info">
                            <h2>${escapeHtml(fallbackMovie.Title)}</h2>
                            <p>⭐ <strong>IMDb Rating:</strong> ${fallbackMovie.imdbRating}</p>
                            <p>📅 <strong>Year:</strong> ${fallbackMovie.Year}</p>
                            <p>🎭 <strong>Genre:</strong> ${fallbackMovie.Genre}</p>
                            <p>📖 <strong>Plot:</strong> ${fallbackMovie.Plot}</p>
                            <button onclick="addToWatchlist('${fallbackMovie.imdbID}')">❤️ Add to Watchlist</button>
                        </div>
                    </div>
                `;
            } else {
                modalDetails.innerHTML = `<h2>Movie details not found</h2><p>${escapeHtml(movie.Error || "Unknown error")}</p>`;
            }
            return;
        }

        const poster = movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/280x420?text=No+Poster";

        modalDetails.innerHTML = `
            <div class="movie-details-container">
                <img src="${poster}" alt="${escapeHtml(movie.Title)}">
                <div class="movie-details-info">
                    <h2>${escapeHtml(movie.Title)}</h2>
                    <p>⭐ <strong>IMDb Rating:</strong> ${movie.imdbRating}</p>
                    <p>📅 <strong>Year:</strong> ${movie.Year}</p>
                    <p>🎭 <strong>Genre:</strong> ${movie.Genre}</p>
                    <p>⏱️ <strong>Runtime:</strong> ${movie.Runtime}</p>
                    <p>🎬 <strong>Director:</strong> ${movie.Director}</p>
                    <p>👤 <strong>Actors:</strong> ${movie.Actors}</p>
                    <p>📖 <strong>Plot:</strong> ${movie.Plot}</p>
                    <button onclick="addToWatchlist('${movie.imdbID}')">❤️ Add to Watchlist</button>
                </div>
            </div>
        `;
    } catch (error) {
        console.error(error);
        if (fallbackMovie) {
            modalDetails.innerHTML = `
                <div class="movie-details-container">
                    <img src="${fallbackMovie.Poster || "https://via.placeholder.com/280x420?text=No+Poster"}" alt="${escapeHtml(fallbackMovie.Title)}">
                    <div class="movie-details-info">
                        <h2>${escapeHtml(fallbackMovie.Title)}</h2>
                        <p>⭐ <strong>IMDb Rating:</strong> ${fallbackMovie.imdbRating}</p>
                        <p>📅 <strong>Year:</strong> ${fallbackMovie.Year}</p>
                        <p>🎭 <strong>Genre:</strong> ${fallbackMovie.Genre}</p>
                        <p>📖 <strong>Plot:</strong> ${fallbackMovie.Plot}</p>
                        <button onclick="addToWatchlist('${fallbackMovie.imdbID}')">❤️ Add to Watchlist</button>
                    </div>
                </div>
            `;
        } else {
            modalDetails.innerHTML = "<h2>Something went wrong</h2><p>Unable to load movie details.</p>";
        }
    }
}

function closeMovieModal() {
    if (movieModal) {
        movieModal.style.display = "none";
    }
}

async function addToWatchlist(imdbID) {
    const watchlist = getWatchlist();
    const exists = watchlist.some((movie) => movie.imdbID === imdbID);

    if (exists) {
        alert("❤️ This movie is already in your watchlist!");
        updateWatchlistCount();
        return;
    }

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}`);
        const movie = await response.json();

        if (movie.Response === "False") {
            alert("Unable to add movie.");
            return;
        }

        watchlist.push({
            imdbID: movie.imdbID,
            title: movie.Title,
            poster: movie.Poster,
            year: movie.Year
        });

        setWatchlist(watchlist);
        updateWatchlistCount();
        displayWatchlist();
        alert(`❤️ ${movie.Title} added to your watchlist!`);
    } catch (error) {
        console.error(error);
        alert("Unable to add movie to watchlist.");
    }
}

function displayWatchlist() {
    const watchlist = getWatchlist();
    refs.watchlistContainer.innerHTML = "";
    updateWatchlistCount();

    if (!watchlist.length) {
        refs.watchlistContainer.innerHTML = `
            <div class="empty-watchlist">
                <div class="empty-watchlist-icon">❤️</div>
                <h3>Your watchlist is empty</h3>
                <p>Add movies you want to watch later.</p>
            </div>
        `;
        return;
    }

    watchlist.forEach((movie) => {
        const card = document.createElement("div");
        card.className = "watchlist-card";

        card.innerHTML = `
            <img src="${movie.poster && movie.poster !== "N/A" ? movie.poster : "https://via.placeholder.com/500x750?text=No+Poster"}" alt="${escapeHtml(movie.title)}" class="watchlist-poster" onclick="openWatchlistMovie('${movie.imdbID}')">
            <div class="watchlist-info">
                <h3 class="watchlist-title" onclick="openWatchlistMovie('${movie.imdbID}')">${escapeHtml(movie.title)}</h3>
                <p>📅 ${movie.year}</p>
                <button class="watchlist-view-btn" onclick="openWatchlistMovie('${movie.imdbID}')">🎬 View Details</button>
                <button class="remove-watchlist-btn" onclick="removeFromWatchlist('${movie.imdbID}')">🗑️ Remove</button>
            </div>
        `;

        refs.watchlistContainer.appendChild(card);
    });
}

function removeFromWatchlist(imdbID) {
    let watchlist = getWatchlist();
    const removedMovie = watchlist.find((movie) => movie.imdbID === imdbID);
    watchlist = watchlist.filter((movie) => movie.imdbID !== imdbID);

    setWatchlist(watchlist);
    updateWatchlistCount();
    displayWatchlist();

    if (removedMovie) {
        alert(`🗑️ ${removedMovie.title} removed from your watchlist.`);
    }
}

async function openWatchlistMovie(imdbID) {
    await getMovieDetails(imdbID);
}

function toggleFilter() {
    if (!refs.filterBox) return;

    const isOpen = refs.filterBox.classList.toggle("show");
    const filterButton = document.getElementById("filterBtn");
    const filterFields = document.querySelectorAll("#typeFilter, #industryFilter, #sortFilter");

    filterFields.forEach((field) => {
        field.style.display = isOpen ? "block" : "";
    });

    if (filterButton) {
        filterButton.setAttribute("aria-expanded", String(isOpen));
    }
}

async function loadTrendingMovies() {
    const trendingSearches = ["Avengers", "Batman", "Spider-Man", "Harry Potter", "Inception"];

    refs.trendingContainer.innerHTML = `
        <div class="trending-loading">
            <div class="loader"></div>
            <p>Loading trending movies...</p>
        </div>
    `;

    try {
        const results = await Promise.all(
            trendingSearches.map(async (title) => {
                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}&type=movie`);
                if (!response.ok) {
                    return [];
                }
                const data = await response.json();
                return data.Search || [];
            })
        );

        const movies = results.flat();
        const uniqueMovies = [];

        movies.forEach((movie) => {
            if (!uniqueMovies.some((item) => item.imdbID === movie.imdbID)) {
                uniqueMovies.push(movie);
            }
        });

        refs.trendingContainer.innerHTML = "";

        const finalMovies = uniqueMovies.length ? uniqueMovies : getFallbackMovies("", "movie", "");

        finalMovies.slice(0, 12).forEach((movie) => {
            const poster = movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/500x750?text=No+Poster";

            const card = document.createElement("div");
            card.className = "trending-card";

            card.innerHTML = `
                <img src="${poster}" alt="${escapeHtml(movie.Title)}">
                <div class="trending-info">
                    <h3>${escapeHtml(movie.Title)}</h3>
                    <p>📅 ${movie.Year}</p>
                    <button onclick="getMovieDetails('${movie.imdbID}')">View Details</button>
                </div>
            `;

            refs.trendingContainer.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        refs.trendingContainer.innerHTML = "";
        getFallbackMovies("", "movie", "").slice(0, 12).forEach((movie) => {
            const card = document.createElement("div");
            card.className = "trending-card";
            card.innerHTML = `
                <img src="${movie.Poster || "https://via.placeholder.com/500x750?text=No+Poster"}" alt="${escapeHtml(movie.Title)}">
                <div class="trending-info">
                    <h3>${escapeHtml(movie.Title)}</h3>
                    <p>📅 ${movie.Year}</p>
                    <button onclick="getMovieDetails('${movie.imdbID}')">View Details</button>
                </div>
            `;
            refs.trendingContainer.appendChild(card);
        });
    }
}

async function loadFeaturedMovie() {
    const movieName = state.featuredMovies[state.featuredIndex];

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(movieName)}&plot=full`);
        const movie = await response.json();

        if (movie.Response === "False") {
            return;
        }

        state.featuredMovie = movie;

        refs.heroSection.style.backgroundImage = `linear-gradient(90deg, rgba(5,5,12,0.98) 0%, rgba(5,5,12,0.88) 45%, rgba(5,5,12,0.25) 100%), url("${movie.Poster || "https://via.placeholder.com/1200x600?text=Movie"}")`;
        refs.heroTitle.innerHTML = `Discover Your <span>${escapeHtml(movie.Title)}</span>`;
        refs.heroMeta.innerHTML = `⭐ ${movie.imdbRating || "N/A"} &nbsp; • &nbsp; 📅 ${movie.Year || "N/A"} &nbsp; • &nbsp; ⏱️ ${movie.Runtime || "N/A"}`;
        refs.heroDescription.textContent = movie.Plot || "No description available.";
        refs.heroDetailsBtn.onclick = () => getMovieDetails(movie.imdbID);
        renderRelatedMovies(movie);
        updateHeroDots();
    } catch (error) {
        console.error("Featured movie error:", error);
    }
}

function getGenreKey(genreText) {
    const value = (genreText || "").toLowerCase();

    if (value.includes("action") || value.includes("adventure")) return "action";
    if (value.includes("drama")) return "drama";
    if (value.includes("romance") || value.includes("family")) return "romance";
    if (value.includes("comedy")) return "comedy";
    if (value.includes("thriller") || value.includes("crime") || value.includes("mystery")) return "thriller";
    if (value.includes("sci-fi") || value.includes("science fiction") || value.includes("fantasy")) return "sci";
    if (value.includes("animation")) return "animation";
    return "drama";
}

async function getPosterForTitle(title) {
    if (!title) return "";

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(title)}&plot=short`);
        if (!response.ok) {
            throw new Error(`Poster request failed with status ${response.status}`);
        }
        const movie = await response.json();
        return movie && movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "";
    } catch (error) {
        console.error(`Poster lookup failed for "${title}":`, error);
        return "";
    }
}

async function loadRegionalPosters() {
    const posterImages = document.querySelectorAll(".regional-poster[data-poster-title]");

    await Promise.all(Array.from(posterImages, async (image) => {
        const title = image.dataset.posterTitle;
        const poster = await getPosterForTitle(title);

        if (poster) {
            image.src = poster;
            image.alt = `${title} movie poster`;
        }
    }));
}

async function renderRelatedMovies(movie) {
    if (!refs.relatedMovies) return;

    const title = movie.Title || "Movie";
    const genreKey = getGenreKey(movie.Genre || "Drama");
    const relatedTitles = (relatedMovieLibrary[genreKey] || relatedMovieLibrary.drama)
        .filter((relatedTitle) => relatedTitle.toLowerCase() !== title.toLowerCase())
        .slice(0, 4);

    if (!relatedTitles.length) {
        refs.relatedMovies.innerHTML = "";
        return;
    }

    const relatedCards = await Promise.all(
        relatedTitles.map(async (relatedTitle) => ({
            title: relatedTitle,
            poster: await getPosterForTitle(relatedTitle)
        }))
    );

    refs.relatedMovies.innerHTML = `
        <div class="related-label">Related movies</div>
        <div class="related-list">
            ${relatedCards.map(({ title: relatedTitle, poster }) => {
                const safePoster = poster || `https://via.placeholder.com/300x420?text=${encodeURIComponent(relatedTitle)}`;
                return `
                    <button class="related-card" data-title="${escapeHtml(relatedTitle)}" type="button">
                        <img src="${safePoster}" alt="${escapeHtml(relatedTitle)} poster" />
                        <span>${escapeHtml(relatedTitle)}</span>
                    </button>
                `;
            }).join("")}
        </div>
    `;

    const scrollList = refs.relatedMovies.querySelector(".related-list");
    if (scrollList) {
        if (refs.relatedMovies.scrollTimer) {
            clearInterval(refs.relatedMovies.scrollTimer);
        }

        const maxScroll = Math.max(scrollList.scrollWidth - scrollList.clientWidth, 0);
        if (maxScroll > 0) {
            let direction = 1;
            refs.relatedMovies.scrollTimer = setInterval(() => {
                if (scrollList.scrollLeft >= maxScroll) {
                    direction = -1;
                }
                if (scrollList.scrollLeft <= 0) {
                    direction = 1;
                }
                scrollList.scrollBy({ left: direction * 180, behavior: "smooth" });
            }, 2300);
        }
    }

    refs.relatedMovies.querySelectorAll(".related-card").forEach((button) => {
        button.addEventListener("click", () => {
            const relatedTitle = button.dataset.title;
            if (!relatedTitle) return;
            refs.searchInput.value = relatedTitle;
            searchMovies();
            window.scrollTo({ top: refs.movieContainer.offsetTop - 30, behavior: "smooth" });
        });
    });
}

function createHeroDots() {
    refs.heroDots.innerHTML = "";

    state.featuredMovies.forEach((movieName, index) => {
        const dot = document.createElement("button");
        dot.className = "hero-dot";

        if (index === state.featuredIndex) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
            state.featuredIndex = index;
            loadFeaturedMovie();
        });

        refs.heroDots.appendChild(dot);
    });
}

function updateHeroDots() {
    const dots = document.querySelectorAll(".hero-dot");
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === state.featuredIndex);
    });
}

function initEvents() {
    document.querySelectorAll(".regional-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const industry = button.dataset.industry;
            if (!industry) return;

            refs.industryFilter.value = industry;
            refs.searchInput.value = "";
            searchMovies();
            document.getElementById("movieContainer").scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    refs.searchBtn.addEventListener("click", searchMovies);
    refs.searchInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            searchMovies();
        }
    });

    refs.typeFilter.addEventListener("change", () => {
        if (state.currentMovies.length) {
            displayMovies(state.currentMovies);
        } else if (refs.searchInput.value.trim()) {
            searchMovies();
        }
    });

    refs.industryFilter.addEventListener("change", searchMovies);

    refs.sortFilter.addEventListener("change", () => {
        if (state.currentMovies.length) {
            displayMovies(state.currentMovies);
        } else if (refs.searchInput.value.trim()) {
            searchMovies();
        }
    });

    refs.watchlistSearch.addEventListener("input", () => {
        const searchText = refs.watchlistSearch.value.toLowerCase().trim();
        const cards = document.querySelectorAll("#watchlistContainer .watchlist-card");

        cards.forEach((card) => {
            const titleEl = card.querySelector(".watchlist-title");
            if (!titleEl) return;

            const movieTitle = titleEl.textContent.toLowerCase();
            card.style.display = movieTitle.includes(searchText) ? "" : "none";
        });
    });

    refs.clearWatchlistBtn.addEventListener("click", () => {
        localStorage.removeItem("watchlist");
        displayWatchlist();
    });

    refs.heroPrev.addEventListener("click", () => {
        state.featuredIndex = (state.featuredIndex - 1 + state.featuredMovies.length) % state.featuredMovies.length;
        loadFeaturedMovie();
    });

    refs.heroNext.addEventListener("click", () => {
        state.featuredIndex = (state.featuredIndex + 1) % state.featuredMovies.length;
        loadFeaturedMovie();
    });

    refs.backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            refs.backToTop.classList.add("show");
        } else {
            refs.backToTop.classList.remove("show");
        }
    });

    if (movieModal) {
        window.addEventListener("click", (event) => {
            if (event.target === movieModal) {
                closeMovieModal();
            }
        });
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem("movie-theme") || "dark";
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        const toggle = document.getElementById("themeToggle");
        if (toggle) {
            toggle.textContent = "☀️ Light";
        }
    }
}

function toggleTheme() {
    const isLight = document.body.classList.toggle("light-mode");
    const toggle = document.getElementById("themeToggle");
    localStorage.setItem("movie-theme", isLight ? "light" : "dark");

    if (toggle) {
        toggle.textContent = isLight ? "☀️ Light" : "🌙 Dark";
    }
}

function initMobileMenu() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const nav = document.querySelector(".main-nav");

    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
        menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
        menuBtn.setAttribute(
            "aria-label",
            nav.classList.contains("open") ? "Close menu" : "Open menu"
        );
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Open menu");
        });
    });
}

function initBannerSlider() {
    const banners = document.querySelectorAll(".south-banner");
    if (!banners.length) return;

    let currentBanner = 0;

    setInterval(() => {
        banners[currentBanner].classList.remove("active");
        currentBanner = (currentBanner + 1) % banners.length;
        banners[currentBanner].classList.add("active");
    }, 4200);
}

function init() {
    initTheme();
    initMobileMenu();
    initBannerSlider();
    createHeroDots();
    initEvents();
    loadTrendingMovies();
    loadFeaturedMovie();
    loadRegionalPosters();
    displayWatchlist();
    updateWatchlistCount();

    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
    }
}

init();