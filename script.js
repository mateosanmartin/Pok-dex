const button = document.getElementById("searchButton");
const input = document.getElementById("pokemonInput");
const container = document.getElementById("pokemonContainer");

button.addEventListener("click", function() {
  const name = input.value.toLowerCase().trim();

  if (name === "") {
    container.innerHTML = "<p style='color:red;'>Please enter a Pokémon name.</p>";
    return;
  }

  fetch("https://pokeapi.co/api/v2/pokemon/" + name)
    .then(function(response) {
      if (!response.ok) {
        container.innerHTML = "<p style='color:red;'>Pokémon not found.</p>";
        return;
      }
      return response.json();
    })
    .then(function(data) {
      if (!data) return;

      const sprite = data.sprites.front_default;
      const cry = data.cries.latest;

      let statsList = "";
      for (let i = 0; i < data.stats.length; i++) {
        statsList += "<li>" + data.stats[i].stat.name + ": " + data.stats[i].base_stat + "</li>";
      }

      container.innerHTML = `
        <div class="pokemon-card">
          <h2>${data.name.toUpperCase()}</h2>
          <img src="${sprite}" alt="${data.name}">
          <h3>Stats</h3>
          <ul>${statsList}</ul>
          <h3>Cry</h3>
          <audio controls src="${cry}"></audio>
        </div>
      `;
    })
    .catch(function() {
      container.innerHTML = "<p style='color:red;'>Error loading Pokémon data.</p>";
    });
});
