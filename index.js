 let omdbkey = "f8d14362"

function search(){
    let input = document.getElementById("movieName");
    console.log(input);
    let movietitle = input.value;
    console.log(" Searching for " + movietitle);
    let url = "https://www.omdbapi.com/?apikey=" + omdbkey + "&t="+ movietitle +" ";

    let httprequest  = new XMLHttpRequest();
    httprequest.open('GET',url);
    httprequest.responseType = 'json';

    httprequest.onload = function(){
        let movie = httprequest.response;
        console.log(movie)
        let titletag = document.getElementById("movieTitle");
        titletag.innerHTML = movie.Title;
        console.log("Title printed");
        let yeartag = document.getElementById("movieYear");
        yeartag.innerHTML = movie.Year;
        console.log("Year printed");
        let imagetag = document.getElementById("moviePoster");
        imagetag.src = movie.Poster;
        imagetag.style.display = "block";
        console.log("Poster printed");
        let plot = document.getElementById("movieplot");
        plot.innerHTML = movie.Plot;
        console.log("Plot printed");
        console.log("Info printed");
        
    }

    httprequest.send();
}