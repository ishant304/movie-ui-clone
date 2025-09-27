let hero = document.querySelector("#hero-section");
let title = document.querySelector("#hero-title");
let info = document.querySelector("#hero-info");
let popularMovie = document.querySelectorAll(".popular-movie")
let popularMovieTitle = document.querySelectorAll(".popular-movie-title")
let trendingMovie = document.querySelectorAll(".trending-movie")
let trendingMovieTitle = document.querySelectorAll(".trending-movie-title")
let popTVMovies = document.querySelectorAll(".PopTV-movie");
let popTVMovieTitles = document.querySelectorAll(".PopTV-movie-title");
let upcomingMovies = document.querySelectorAll(".Upcoming-movie");
let upcomingMovieTitles = document.querySelectorAll(".Upcoming-movie-title");
let modal = document.getElementById("trailer-modal");
let trailerVideo = document.getElementById("trailer-video");
let closeBtn = document.querySelector(".close-btn");
let heroMovieId = null;
let heroMovieType = "movie";

function openModal(youtubeUrl) {
    if (!modal || !trailerVideo) return;
    modal.style.display = "flex";
    trailerVideo.src = youtubeUrl;
}

function closeModal() {
     if (!modal || !trailerVideo) return;
    modal.style.display = "none";
    trailerVideo.src = "";
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
}

if (modal) {
    modal.addEventListener("click", e => {
        if (e.target === modal) closeModal();
    });
}


async function fetchTrailer(id, type = "movie") {
    const response = await fetch(`https://api.themoviedb.org/3/${type}/${id}/videos?api_key=8320fb88b286e59aa704ba7cece11625`);
    const data = await response.json();

    const trailer = data.results.find(v => v.type === "Trailer" && v.site === "YouTube");
    return trailer ? `https://www.youtube.com/embed/${trailer.key}?autoplay=1` : null;
}

document.addEventListener("click", async (e) => {
    const card = e.target.closest(".popular-movie, .trending-movie, .PopTV-movie, .Upcoming-movie");
    if (card) {
        const id = card.dataset.id;
        const type = card.dataset.type || "movie";

        const youtubeUrl = await fetchTrailer(id, type);
        if (youtubeUrl) {
            openModal(youtubeUrl);
        } else {
            alert("Trailer not available!");
        }
    }
});
async function setHeroSection() {
    const response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=8320fb88b286e59aa704ba7cece11625");
    const data = await response.json();
    console.log(data);

    let movie = data.results[0];

    hero.style.backgroundImage = `linear-gradient(to top,rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.85)),
    url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;
    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "top";

    title.textContent = movie.title;
    info.textContent = movie.overview;

    heroMovieId = movie.id;

}

async function setPopularSection() {
    const response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=8320fb88b286e59aa704ba7cece11625");
    const data = await response.json();
    console.log(data);

    for (let i = 0; i < popularMovie.length; i++) {
        popularMovie[i].style.backgroundImage = `url(https://image.tmdb.org/t/p/original${data.results[i + 1].poster_path})`;
        popularMovie[i].dataset.id = data.results[i + 1].id;
        popularMovie[i].dataset.type = "movie";
    }

    for (let i = 0; i < popularMovie.length; i++) {
        popularMovieTitle[i].textContent = data.results[i + 1].title;
    }

}

async function setTrendingSection() {
    const response = await fetch("https://api.themoviedb.org/3/trending/all/week?api_key=8320fb88b286e59aa704ba7cece11625");
    const data = await response.json();
    console.log(data);

    for (let i = 0; i < trendingMovie.length; i++) {
        const item = data.results[i];
        trendingMovie[i].style.backgroundImage = `url(https://image.tmdb.org/t/p/original${data.results[i].poster_path})`;
        trendingMovie[i].dataset.id = item.id;
        trendingMovie[i].dataset.type = item.media_type;
    }

    for (let i = 0; i < trendingMovie.length; i++) {
        trendingMovieTitle[i].textContent = data.results[i].title || data.results[i].name;
    }

}

async function setPopTVSection() {
    const response = await fetch("https://api.themoviedb.org/3/tv/popular?api_key=8320fb88b286e59aa704ba7cece11625");
    const data = await response.json();
    console.log(data);

    for (let i = 0; i < popTVMovies.length; i++) {
        const item = data.results[i];
        popTVMovies[i].style.backgroundImage = `url(https://image.tmdb.org/t/p/original${data.results[i].poster_path})`;
        popTVMovies[i].dataset.id = item.id;
        popTVMovies[i].dataset.type = "tv";
    }

    for (let i = 0; i < popTVMovieTitles.length; i++) {
        popTVMovieTitles[i].textContent = data.results[i].name; 
    }
}

async function setUpcomingSection() {
    const response = await fetch("https://api.themoviedb.org/3/movie/upcoming?api_key=8320fb88b286e59aa704ba7cece11625");
    const data = await response.json();
    console.log(data);

    for (let i = 0; i < upcomingMovies.length; i++) {
        const item = data.results[i];
        upcomingMovies[i].style.backgroundImage = `url(https://image.tmdb.org/t/p/w500${data.results[i].poster_path})`;
        upcomingMovieTitles[i].textContent = data.results[i].title;
        upcomingMovies[i].dataset.id = item.id;
        upcomingMovies[i].dataset.type = "movie";
    }
}



document.addEventListener("DOMContentLoaded", () => {
    setHeroSection();
    setPopularSection();
    setTrendingSection();
    setPopTVSection();
    setUpcomingSection();
});