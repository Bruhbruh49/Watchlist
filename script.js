console.log("js.console");
let data;
let grid= document.querySelector(".grid-container");
var xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = function() {
  if (this.readyState == 4 && this.status == 200) {
    data = JSON.parse(xhttp.responseText);
    console.log(data);
  }
  data.forEach(function(anime) {
    let card = document.createElement("div");
    card.classList.add ("card")
  });
  let textData =
  "<div class='anime-title'>" + anime.title + "</div>" +
  "<span>"+
    "<img class='anime-image' src='" + anime.image_url + "'/>" +
    "<div class='anime-info'>" +
      "<div class='anime-score'>Score: " + anime.score + "</div>" +
      "<div class='anime-episodes'>Episodes: " + anime.episodes + "</div>" +
        "<div class='anime-synopsis'>" + anime.synopsis + "</div>" +
    "</div>" +
  "</span>";
  grid.appendChild(card);
}
card.innerHTML = textData;
if (anime.score >= 8) {
  card.classList.add("high-score");
} else if (anime.score >= 5) {
  card.classList.add("medium-score");
} else {
  card.classList.add("low-score");
}
xhttp.open("GET", "anime.JSON", true);
xhttp.send();   