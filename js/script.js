const url = 'https://api.themoviedb.org/3/movie/popular';
const base_url = 'https://image.tmdb.org/t/p/w500/';
let list = [];
const displayMovies = document.querySelector('#display-movies')
const movie = JSON.parse(localStorage.getItem("movie"));
const search = document.getElementById("search");

if (search) {
    search.addEventListener('input', (e) => {
        console.log(e);

        const { value } = e.target;

        let newList = list.filter(item =>
            item.title.toLowerCase().includes(value.toLowerCase())
        )
        displayMovie(newList)
    })
}

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5YTcxZTYwNjY1M2QxYTI3OWJhOTEwMDUyYWQzMzdlMSIsIm5iZiI6MTc3MjUwOTQ4Ny4yOSwic3ViIjoiNjlhNjU5MmZlYzhlZmY3ODVjOGRkMDQ0Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.UI38Km6O-ZEOXwW5Fw7nQNOmMflBoNv2rl9NytHRjn4'
    }
};

fetch(url, options)
    .then(res => res.json())
    .then(json => {
        list = json.results;
        displayMovie(list);
        // console.log(json.results);

    })
    .catch(err => console.error(err));

const displayMovie = (movies) => {
    displayMovies.innerHTML = '';
    movies.forEach((movie) => {
        const { backdrop_path, title, overview, release_date } = movie;
        let col = document.createElement('div');
        col.classList.add('col-md-3', 'd-flex');
        col.innerHTML = `
            <div class="card h-100 shadow-1">
                <img src="${base_url + backdrop_path}" class="card-img-top" alt="${title}">
                <div class="card-body">
                    <h5 class="card-title">${title}</h5>
                    <strong>Release Date: </strong> <span>${release_date}</span>
                    <p class="card-text">${overview.split(' ').length > 20
                ? overview.split(' ').slice(0, 20).join(' ') + '...'
                : overview}</p>
                    <button onclick='openDetails(${JSON.stringify(movie)})' class="btn btn-danger"> View Details </button>
                </div>
            </div>
        `
        // console.log(col);

        if (displayMovies) {
            displayMovies.appendChild(col);
        }
    })
}

const openDetails = (movie) => {

    localStorage.setItem("movie", JSON.stringify(movie));
    window.location.href = "details.html";
}

const details = document.getElementById("movie-details");
if (movie && details) {

    const base_url = "https://image.tmdb.org/t/p/w500";

    const details = document.getElementById("movie-details");

    details.innerHTML = `
    
        <div style="
            background-image:url(${base_url + movie.backdrop_path});
            background-size:cover;
            padding:80px;
            color:white;
        ">
        
            <div style="display:flex; gap:30px; align-items:center;">
            
                <img src="${base_url + movie.poster_path}" 
                style="width:250px; border-radius:10px;">
                
                <div class = "movie-content">
                
                    <h1>${movie.title}</h1>
                    
                    <p class="fs-5 rating-box"> Rating : ${movie.vote_average}</p>
                    
                    <p class = "fw-bold fs-5">Release Date : ${movie.release_date}</p>
                    
                </div>
                
            </div>
            
        </div>
        
        
        <div style="padding:40px">
        
            <h2>About Movie</h2>
            
            <p class="fs-5 fw-light">${movie.overview}</p>
            
        </div>
    
    `
}
