
let TopMoviesAPIURL =
    "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";

let IMGPATH =
    "https://image.tmdb.org/t/p/w1280";

let SEARCHAPI =
    "https://api.themoviedb.org/3/search/movie?api_key=04c35731a5ee918f014970082a0088b1&query=";

let searchIcon = document.querySelector(".container #icon")

console.log(searchIcon);

async function fetchmovies(api) {
    let response = await fetch(api);
    let data = await response.json();

    showmovies(data.results)

}
fetchmovies(TopMoviesAPIURL)
let container = document.querySelector(".container")

function showmovies(movies) {
    container.innerHTML = ""
    for (let data of movies) {
        let image = "https://image.tmdb.org/t/p/w1280" + data.poster_path;

        let overview = data.overview

        let div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `<img src=${image}
                alt="" width="100%" height="100%">

            <div class="overview">
                <h1>overview:</h1>
                <p>${overview}</p>
            </div>`


        document.querySelector(".container").append(div);

    }

}

document.querySelector(".input-container input").addEventListener(
    "keyup",
    function (e) {
        let value = e.target.value;

        if (value == "") {
            fetchmovies(TopMoviesAPIURL)
        }
        else {
            fetchmovies(SEARCHAPI + value)
        }
    }

)

