const movieCards = document.querySelectorAll(".movie-card");

movieCards.forEach(card => {

const stars = card.querySelectorAll(".star");
const ratingText = card.querySelector(".rating-value");

stars.forEach((star, index) => {

star.addEventListener("click", () => {

stars.forEach((s,i) => {

if(i <= index){
s.classList.add("active");
}
else{
s.classList.remove("active");
}

});

ratingText.textContent = "Rating: " + (index + 1);

});

});

});
function searchMovies(){

const input = document.getElementById("searchInput").value.toLowerCase();

const filteredMovies = movies.filter(movie =>
movie.title.toLowerCase().includes(input)
);

displayFilteredMovies(filteredMovies);

}
const movies = [
{
title: "Inception",
genre: "Sci-Fi",
year: 2010,
image: "https://via.placeholder.com/300x400",
description: "A thief enters dreams to steal secrets.",
trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
},
{
title: "Interstellar",
genre: "Sci-Fi",
year: 2014,
image: "https://via.placeholder.com/300x400",
description: "Explorers travel through a wormhole.",
trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
},
{
title: "The Dark Knight",
genre: "Action",
year: 2008,
image: "https://via.placeholder.com/300x400",
description: "Batman faces Joker in Gotham.",
trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
},
{
title: "Avengers: Endgame",
genre: "Action",
year: 2019,
image: "https://via.placeholder.com/300x400",
description: "Heroes unite to defeat Thanos.",
trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
},
{
title: "Titanic",
genre: "Romance",
year: 1997,
image: "https://via.placeholder.com/300x400",
description: "Love story on a doomed ship.",
trailer: "https://www.youtube.com/embed/kVrqfYjkTdQ"
},
{
title: "Joker",
genre: "Drama",
year: 2019,
image: "https://via.placeholder.com/300x400",
description: "Origin story of Joker.",
trailer: "https://www.youtube.com/embed/zAGVQLHvwOY"
},
{
title: "Avatar",
genre: "Fantasy",
year: 2009,
image: "https://via.placeholder.com/300x400",
description: "Humans explore Pandora.",
trailer: "https://www.youtube.com/embed/5PSNL1qE6VY"
},
{
title: "Spider-Man: No Way Home",
genre: "Action",
year: 2021,
image: "https://via.placeholder.com/300x400",
description: "Spider-Man faces multiverse chaos.",
trailer: "https://www.youtube.com/embed/JfVOs4VSpmA"
},
{
title: "Doctor Strange",
genre: "Fantasy",
year: 2016,
image: "https://via.placeholder.com/300x400",
description: "A surgeon becomes a sorcerer.",
trailer: "https://www.youtube.com/embed/HSzx-zryEgM"
},
{
title: "Black Panther",
genre: "Action",
year: 2018,
image: "https://via.placeholder.com/300x400",
description: "King of Wakanda rises.",
trailer: "https://www.youtube.com/embed/xjDjIWPwcPU"
},
{
title: "Frozen",
genre: "Animation",
year: 2013,
image: "https://via.placeholder.com/300x400",
description: "Two sisters and magical powers.",
trailer: "https://www.youtube.com/embed/TbQm5doF_Uc"
},
{
title: "The Lion King",
genre: "Animation",
year: 1994,
image: "https://via.placeholder.com/300x400",
description: "Journey of Simba.",
trailer: "https://www.youtube.com/embed/4sj1MT05lAA"
},
{
title: "Harry Potter",
genre: "Fantasy",
year: 2001,
image: "https://via.placeholder.com/300x400",
description: "A wizard's journey begins.",
trailer: "https://www.youtube.com/embed/VyHV0BRtdxo"
},
{
title: "Fast & Furious",
genre: "Action",
year: 2009,
image: "https://via.placeholder.com/300x400",
description: "High-speed car action.",
trailer: "https://www.youtube.com/embed/2TAOizOnNPo"
},
{
title: "Jurassic Park",
genre: "Adventure",
year: 1993,
image: "https://via.placeholder.com/300x400",
description: "Dinosaurs come alive.",
trailer: "https://www.youtube.com/embed/QWBKEmWWL38"
}
];
function displayMovies(){

const container = document.querySelector(".movie-container");

container.innerHTML = "";

movies.forEach((movie, index) => {

const movieCard = document.createElement("div");
movieCard.classList.add("movie-card");

movieCard.innerHTML = `
<img src="${movie.image}">

<h2>${movie.title}</h2>

<p>Genre: ${movie.genre}</p>
<p>Year: ${movie.year}</p>

<div class="rating">
<span class="star">★</span>
<span class="star">★</span>
<span class="star">★</span>
<span class="star">★</span>
<span class="star">★</span>
</div>

<p class="rating-value">Rating: 0</p>

<button class="details-btn" onclick="openModal(${index})">
View Details
</button>
`;

container.appendChild(movieCard);

});

addRatingFunction(); // important

}
displayMovies();
function displayFilteredMovies(filteredMovies){

const container = document.querySelector(".movie-container");

container.innerHTML = "";

filteredMovies.forEach((movie, index) => {

const movieCard = document.createElement("div");
movieCard.classList.add("movie-card");

movieCard.innerHTML = `
<img src="${movie.image}">
<h2>${movie.title}</h2>
<p>Genre: ${movie.genre}</p>
<p>Year: ${movie.year}</p>

<div class="rating">
<span class="star">★</span>
<span class="star">★</span>
<span class="star">★</span>
<span class="star">★</span>
<span class="star">★</span>
</div>

<p class="rating-value">Rating: 0</p>
<button class="details-btn" onclick="openModal(${index})">
View Details
</button>
`;

container.appendChild(movieCard);

});

addRatingFunction();

}
function openModal(index){

const movie = movies[index];

document.getElementById("modalTitle").textContent = movie.title;
document.getElementById("modalGenre").textContent = "Genre: " + movie.genre;
document.getElementById("modalYear").textContent = "Year: " + movie.year;
document.getElementById("modalDescription").textContent = movie.description;

document.getElementById("modalTrailer").src = movie.trailer;

document.getElementById("movieModal").style.display = "flex";

}
const closeBtn = document.querySelector(".close-btn");

closeBtn.addEventListener("click", () => {
document.getElementById("movieModal").style.display = "none";
});

function closeModal(){

document.getElementById("movieModal").style.display = "none";

// Stop video
document.getElementById("modalTrailer").src = "";

}
window.onclick = function(event){

const modal = document.getElementById("movieModal");

if(event.target === modal){
modal.style.display = "none";
}

}