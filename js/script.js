
getMovieData();

async function getMovieData() {

    try {
let url = "https://www.omdbapi.com/?apikey=12215ee6&s=super%20mario";

let response = await fetch(url); // fetch is an asynchronous function, it will return a promise that will eventually resolve to the response of the request
let data = await response.json(); // await is used to wait for the promise to resolve, it will pause the execution of the code until the promise is resolved. Once the promise is resolved, it will return the data in JSON format and assign it to the variable data.

console.log(data);
} catch (error) {

    if (error instanceof TypeError) {
        console.log("There was a network error. Please try again later.");
    }
    alert("An error occurred while fetching the movie data. Please try again later.");}

}