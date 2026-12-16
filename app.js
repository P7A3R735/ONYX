const main = document.querySelector("main");

const searchSection = document.createElement("section");

searchSection.innerHTML = `
  <h2 style="margin:25px 0 15px">Поиск музыки</h2>

  <input
    id="musicSearch"
    placeholder="Название трека или исполнитель"
    style="
      width:100%;
      padding:15px;
      border-radius:14px;
      border:1px solid #ffffff30;
      background:#ffffff10;
      color:white;
      outline:none;
    "
  >

  <button id="searchButton"
    style="
      margin-top:12px;
      padding:13px 20px;
      border:0;
      border-radius:12px;
      background:#ddd;
      color:#111;
    ">
    Найти музыку
  </button>

  <div id="results" style="margin-top:20px"></div>
`;

main.appendChild(searchSection);

const audio = document.createElement("audio");
audio.controls = true;
audio.style.width = "100%";
audio.style.marginTop = "20px";
main.appendChild(audio);

document.getElementById("searchButton")
.addEventListener("click", async () => {

  const query = document.getElementById("musicSearch").value.trim();
  const results = document.getElementById("results");

  if (!query) {
    results.textContent = "Введи название музыки.";
    return;
  }

  results.textContent = "Ищем треки...";

  try {
    const response = await fetch(
      "https://api.jamendo.com/v3.0/tracks/?" +
      new URLSearchParams({
        client_id: "709fa152",
        format: "json",
        limit: "15",
        search: query,
        typ:"single albumtrack",
        audioformat: "mp31"
      })
    );

    const data = await response.json();console.log(data.headers);

    results.innerHTML = "";

    data.results.forEach(track => {

      const item = document.createElement("div");

      item.style.padding = "15px";
      item.style.marginBottom = "10px";
      item.style.borderRadius = "14px";
      item.style.background = "#ffffff10";

      const title = document.createElement("strong");
      title.textContent = track.name;

      const artist = document.createElement("p");
      artist.textContent = track.artist_name;
      artist.style.color = "#999";

      const play = document.createElement("button");
      play.textContent = "▶ Слушать";

      play.onclick = () => {
        audio.src = track.audio;
        audio.play();
      };

      item.append(title, artist, play);
      results.appendChild(item);
    });

    if (!data.results.length) {
      results.textContent = "Ничего не найдено.";
    }

  } catch (error) {
    results.textContent = "Ошибка загрузки музыки.";
  }
});
