
const games = [
  {
    name: "Monopoly",
    category: "Famille",
    emoji: "🏠",
    players: "2 à 8",
    duration: "60 à 180 min",
    age: "8 ans et +",
    description: "Achetez des propriétés, construisez des maisons et des hôtels et gérez votre argent.",
    rules: "Chaque joueur lance les dés, avance sur le plateau et peut acheter les propriétés disponibles. Le but est de gérer son patrimoine et de mettre ses adversaires en faillite."
  },
  {
    name: "Catan",
    category: "Stratégie",
    emoji: "🏝️",
    players: "3 à 4",
    duration: "60 à 90 min",
    age: "10 ans et +",
    description: "Construisez des routes et des villages sur une île.",
    rules: "Récupérez des ressources grâce aux dés, échangez avec les autres joueurs et construisez des colonies pour gagner des points."
  },
  {
    name: "Uno",
    category: "Cartes",
    emoji: "🃏",
    players: "2 à 10",
    duration: "15 à 30 min",
    age: "7 ans et +",
    description: "Débarrassez-vous de toutes vos cartes.",
    rules: "Jouez une carte de même couleur ou de même numéro. Utilisez les cartes spéciales pour compliquer la partie."
  },
  {
    name: "Dixit",
    category: "Ambiance",
    emoji: "🎨",
    players: "3 à 8",
    duration: "30 min",
    age: "8 ans et +",
    description: "Devinez les cartes illustrées grâce aux indices.",
    rules: "Le conteur donne un indice sur une carte. Les autres choisissent une carte qui correspond. Il faut retrouver la carte du conteur."
  },
  {
    name: "Les Aventuriers du Rail",
    category: "Stratégie",
    emoji: "🚂",
    players: "2 à 5",
    duration: "30 à 60 min",
    age: "8 ans et +",
    description: "Reliez les villes avec vos trains.",
    rules: "Collectionnez des cartes wagon et utilisez-les pour prendre des routes ferroviaires. Réalisez vos objectifs de destinations."
  },
  {
    name: "Scrabble",
    category: "Réflexion",
    emoji: "🔤",
    players: "2 à 4",
    duration: "45 à 90 min",
    age: "10 ans et +",
    description: "Créez des mots et marquez un maximum de points.",
    rules: "Placez des lettres sur le plateau pour former des mots. Les cases spéciales permettent de multiplier les points."
  },
  {
    name: "Cluedo",
    category: "Réflexion",
    emoji: "🔎",
    players: "2 à 6",
    duration: "45 min",
    age: "8 ans et +",
    description: "Résolvez une enquête et découvrez le coupable.",
    rules: "Déplacez-vous dans les pièces, formulez des hypothèses et éliminez les possibilités grâce aux indices."
  },
  {
    name: "Skyjo",
    category: "Cartes",
    emoji: "🌈",
    players: "2 à 8",
    duration: "30 min",
    age: "8 ans et +",
    description: "Essayez d'obtenir le moins de points possible.",
    rules: "Révélez et échangez vos cartes afin de réduire le total de vos colonnes."
  },
  {
    name: "Dobble",
    category: "Ambiance",
    emoji: "👁️",
    players: "2 à 8",
    duration: "15 min",
    age: "6 ans et +",
    description: "Repérez rapidement le symbole identique.",
    rules: "Chaque paire de cartes possède un symbole commun. Trouvez-le avant les autres."
  },
  {
    name: "7 Wonders",
    category: "Stratégie",
    emoji: "🏛️",
    players: "3 à 7",
    duration: "30 min",
    age: "10 ans et +",
    description: "Développez une civilisation antique.",
    rules: "Choisissez des cartes à chaque âge pour développer votre économie, votre science et votre puissance militaire."
  },
  {
    name: "Azul",
    category: "Réflexion",
    emoji: "🟦",
    players: "2 à 4",
    duration: "30 à 45 min",
    age: "8 ans et +",
    description: "Décorez un mur avec des tuiles colorées.",
    rules: "Sélectionnez des tuiles et placez-les sur votre plateau pour obtenir des combinaisons de points."
  },
  {
    name: "Carcassonne",
    category: "Stratégie",
    emoji: "🏰",
    players: "2 à 5",
    duration: "30 à 45 min",
    age: "7 ans et +",
    description: "Construisez un paysage médiéval.",
    rules: "Posez des tuiles pour créer des villes, des routes et des champs. Placez vos pions pour marquer des points."
  },
  {
    name: "Time's Up!",
    category: "Ambiance",
    emoji: "⏳",
    players: "4 et +",
    duration: "40 min",
    age: "12 ans et +",
    description: "Faites deviner des personnages à votre équipe.",
    rules: "Jouez plusieurs manches avec des contraintes différentes pour faire deviner les mêmes personnages."
  },
  {
    name: "Jungle Speed",
    category: "Ambiance",
    emoji: "🌴",
    players: "2 à 10",
    duration: "15 min",
    age: "7 ans et +",
    description: "Soyez le plus rapide à attraper le totem.",
    rules: "Lorsque deux joueurs ont des symboles identiques, ils doivent attraper le totem."
  },
  {
    name: "Pandemic",
    category: "Stratégie",
    emoji: "🧪",
    players: "2 à 4",
    duration: "45 min",
    age: "8 ans et +",
    description: "Travaillez ensemble pour sauver le monde.",
    rules: "Les joueurs coopèrent pour traiter les épidémies, voyager et découvrir les remèdes."
  },
  {
    name: "Kingdomino",
    category: "Réflexion",
    emoji: "👑",
    players: "2 à 4",
    duration: "15 à 25 min",
    age: "8 ans et +",
    description: "Construisez votre royaume avec des dominos.",
    rules: "Choisissez des dominos et assemblez des terrains identiques pour former votre royaume."
  },
  {
    name: "Mille Bornes",
    category: "Cartes",
    emoji: "🚗",
    players: "2 à 6",
    duration: "30 min",
    age: "6 ans et +",
    description: "Soyez le premier à parcourir 1 000 kilomètres.",
    rules: "Jouez des cartes de distance, de protection et d'attaque pour avancer sur la route."
  },
  {
    name: "Blanc-Manger Coco",
    category: "Ambiance",
    emoji: "😂",
    players: "3 et +",
    duration: "30 min",
    age: "18 ans et +",
    description: "Un jeu de phrases humoristiques pour adultes.",
    rules: "Complétez une phrase avec une carte réponse. Le juge choisit sa combinaison préférée."
  },
  {
    name: "Puissance 4",
    category: "Réflexion",
    emoji: "🔴",
    players: "2",
    duration: "10 min",
    age: "6 ans et +",
    description: "Alignez quatre jetons de votre couleur.",
    rules: "À tour de rôle, faites tomber un jeton dans une colonne. Le premier à aligner quatre jetons gagne."
  },
  {
    name: "Risk",
    category: "Stratégie",
    emoji: "🌍",
    players: "2 à 6",
    duration: "60 à 180 min",
    age: "10 ans et +",
    description: "Développez votre territoire sur une carte du monde.",
    rules: "Déployez vos armées, attaquez des territoires et tentez de remplir vos objectifs."
  }
];

let currentCategory = "Tous";
let favorites = JSON.parse(localStorage.getItem("boardFavorites") || "[]");

const gamesContainer = document.getElementById("games");
const favoritesContainer = document.getElementById("favorites");
const search = document.getElementById("search");

function renderGames() {
  const query = search.value.toLowerCase();

  const filtered = games.filter(game => {
    const matchesName = game.name.toLowerCase().includes(query);
    const matchesCategory =
      currentCategory === "Tous" ||
      game.category === currentCategory;

    return matchesName && matchesCategory;
  });

  document.getElementById("counter").textContent =
    filtered.length + " jeux affichés";

  gamesContainer.innerHTML = filtered.length
    ? filtered.map(game => createCard(game)).join("")
    : '<p class="empty">Aucun jeu trouvé.</p>';

  renderFavorites();
}

function createCard(game) {
  const index = games.indexOf(game);
  const isFavorite = favorites.includes(index);

  return `
    <article class="game-card">
      <div class="game-cover">${game.emoji}</div>
      <div class="game-info">
        <h3>${game.name}</h3>
        <p>🏷️ ${game.category}</p>
        <p>👥 ${game.players} joueurs</p>
        <p>⏱️ ${game.duration}</p>
        <div class="game-actions">
          <button class="details"
            onclick="showDetails(${index})">
            Détails
          </button>
          <button class="favorite"
            onclick="toggleFavorite(${index})">
            ${isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function showDetails(index) {
  const game = games[index];

  document.getElementById("modal-body").innerHTML = `
    <div style="font-size:60px">${game.emoji}</div>
    <span class="tag">${game.category}</span>
    <h2>${game.name}</h2>
    <p>${game.description}</p>
    <p><strong>Joueurs :</strong> ${game.players}</p>
    <p><strong>Durée :</strong> ${game.duration}</p>
    <p><strong>Âge conseillé :</strong> ${game.age}</p>
    <h3>Comment jouer ?</h3>
    <p>${game.rules}</p>
  `;

  document.getElementById("modal").classList.add("show");
}

function toggleFavorite(index) {
  if (favorites.includes(index)) {
    favorites = favorites.filter(item => item !== index);
  } else {
    favorites.push(index);
  }

  localStorage.setItem("boardFavorites", JSON.stringify(favorites));
  renderGames();
}

function renderFavorites() {
  const favoriteGames = favorites
    .map(index => games[index])
    .filter(Boolean);

  favoritesContainer.innerHTML = favoriteGames.length
    ? favoriteGames.map(game => createCard(game)).join("")
    : '<p class="empty">Tes favoris apparaîtront ici.</p>';
}

search.addEventListener("input", renderGames);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderGames();
  });
});

document.getElementById("close").addEventListener("click", () => {
  document.getElementById("modal").classList.remove("show");
});

document.getElementById("modal").addEventListener("click", event => {
  if (event.target.id === "modal") {
    event.target.classList.remove("show");
  }
});

renderGames();
