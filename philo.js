const input = document.getElementById("searchInput");
const btn = document.getElementById("searchBtn");
const errorMsg = document.getElementById("errorMsg");
const results = document.getElementById("results");

// Activation bouton
input.addEventListener("input", () => {
  btn.disabled = input.value.trim() === "";
});

// Click recherche
btn.addEventListener("click", async () => {

  const query = input.value.trim();

  // Validation
  if (query.length < 3) {
    errorMsg.textContent = "La pensée requiert plus de précision.";
    return;
  }

  errorMsg.textContent = "";
  results.innerHTML = "";
  results.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://api-wisdom.deontex.com/api/v1/quotes?search=${query}&limit=5`
    );

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      results.innerHTML = `<p>Cette vérité n'existe pas dans ce monde possible.</p>`;
      return;
    }

    // Affichage
    data.results.forEach(q => {
      const div = document.createElement("div");
      div.classList.add("quote");

      div.innerHTML = `
        <p>"${q.content}"</p>
        <small>- ${q.author}</small>
      `;

      results.appendChild(div);
    });

  } catch (error) {
    results.innerHTML = `<p>Erreur lors de la recherche.</p>`;
  }

});