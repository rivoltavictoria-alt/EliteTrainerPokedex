const TYPE_COLORS = {
  normal: "#8d8d68",
  fire: "#ea7a3c",
  water: "#539ae2",
  electric: "#f2d94e",
  grass: "#71c558",
  ice: "#70cbd4",
  fighting: "#cb5f48",
  poison: "#b468b7",
  ground: "#cc9f4f",
  flying: "#7da6de",
  psychic: "#e5709b",
  bug: "#94bc4a",
  rock: "#b2a061",
  ghost: "#846ab6",
  dragon: "#6a7baf",
  dark: "#736c75",
  steel: "#89a1b0",
  fairy: "#e397d1"
};

const TYPE_TRANSLATIONS = {
  en: {
    normal: "Normal",
    fire: "Fire",
    water: "Water",
    electric: "Electric",
    grass: "Grass",
    ice: "Ice",
    fighting: "Fighting",
    poison: "Poison",
    ground: "Ground",
    flying: "Flying",
    psychic: "Psychic",
    bug: "Bug",
    rock: "Rock",
    ghost: "Ghost",
    dragon: "Dragon",
    dark: "Dark",
    steel: "Steel",
    fairy: "Fairy"
  },
  es: {
    normal: "Normal",
    fire: "Fuego",
    water: "Agua",
    electric: "Electrico",
    grass: "Planta",
    ice: "Hielo",
    fighting: "Lucha",
    poison: "Veneno",
    ground: "Tierra",
    flying: "Volador",
    psychic: "Psiquico",
    bug: "Bicho",
    rock: "Roca",
    ghost: "Fantasma",
    dragon: "Dragon",
    dark: "Siniestro",
    steel: "Acero",
    fairy: "Hada"
  },
  fr: {
    normal: "Normal",
    fire: "Feu",
    water: "Eau",
    electric: "Electrik",
    grass: "Plante",
    ice: "Glace",
    fighting: "Combat",
    poison: "Poison",
    ground: "Sol",
    flying: "Vol",
    psychic: "Psy",
    bug: "Insecte",
    rock: "Roche",
    ghost: "Spectre",
    dragon: "Dragon",
    dark: "Tenebres",
    steel: "Acier",
    fairy: "Fee"
  }
};
const I18N = {
  en: {
    languageLabel: "Language",
    appTitle: "EliteTrainerPokedex",
    appSubtitle: "Search any Pokemon by name or National Dex number.",
    searchPlaceholder: "e.g. Bulbasaur, 1, 650",
    searchBtn: "Search",
    prevBtn: "Previous",
    nextBtn: "Next",
    prevCardTitle: "Previous",
    nextCardTitle: "Next",
    abilitiesTitle: "Abilities",
    statsTitle: "Base Stats",
    dexLabel: "Dex No.",
    totalLabel: "Total Pokemon",
    hiddenTag: "(Hidden)",
    unavailable: "Unavailable",
    loadingPokemon: "Loading {name}...",
    showing: "Showing {current} of {total} (National Dex)",
    noMatch: "No match in the National Dex. Try another name or number.",
    loadPokemonError: "Could not load this Pokemon. Try another search.",
    loadingDex: "Loading full National Dex list...",
    emptyDex: "National Dex list is empty.",
    apiError: "Could not reach PokeAPI. Check internet and reload."
  },
  es: {
    languageLabel: "Idioma",
    appTitle: "EliteTrainerPokedex",
    appSubtitle: "Busca cualquier Pokemon por nombre o numero de la Pokedex Nacional.",
    searchPlaceholder: "ej. Bulbasaur, 1, 650",
    searchBtn: "Buscar",
    prevBtn: "Anterior",
    nextBtn: "Siguiente",
    prevCardTitle: "Anterior",
    nextCardTitle: "Siguiente",
    abilitiesTitle: "Habilidades",
    statsTitle: "Stats Base",
    dexLabel: "No. Dex",
    totalLabel: "Total Pokemon",
    hiddenTag: "(Oculta)",
    unavailable: "No disponible",
    loadingPokemon: "Cargando {name}...",
    showing: "Mostrando {current} de {total} (Dex Nacional)",
    noMatch: "No hay coincidencias en la Dex Nacional. Prueba otro nombre o numero.",
    loadPokemonError: "No se pudo cargar este Pokemon. Prueba otra busqueda.",
    loadingDex: "Cargando la lista completa de la Dex Nacional...",
    emptyDex: "La lista de la Dex Nacional esta vacia.",
    apiError: "No se pudo conectar con PokeAPI. Revisa tu internet y recarga."
  },
  fr: {
    languageLabel: "Langue",
    appTitle: "EliteTrainerPokedex",
    appSubtitle: "Recherchez n'importe quel Pokemon par nom ou numero du Pokedex National.",
    searchPlaceholder: "ex. Bulbasaur, 1, 650",
    searchBtn: "Rechercher",
    prevBtn: "Precedent",
    nextBtn: "Suivant",
    prevCardTitle: "Precedent",
    nextCardTitle: "Suivant",
    abilitiesTitle: "Capacites",
    statsTitle: "Stats de Base",
    dexLabel: "No. Dex",
    totalLabel: "Total Pokemon",
    hiddenTag: "(Cachee)",
    unavailable: "Indisponible",
    loadingPokemon: "Chargement de {name}...",
    showing: "Affichage {current} sur {total} (Dex National)",
    noMatch: "Aucun resultat dans le Dex National. Essayez un autre nom ou numero.",
    loadPokemonError: "Impossible de charger ce Pokemon. Essayez une autre recherche.",
    loadingDex: "Chargement de la liste complete du Dex National...",
    emptyDex: "La liste du Dex National est vide.",
    apiError: "Impossible de joindre PokeAPI. Verifiez internet et rechargez."
  }
};

const els = {
  status: document.getElementById("status"),
  kalosNo: document.getElementById("kalosNo"),
  nationalNo: document.getElementById("nationalNo"),
  name: document.getElementById("name"),
  sprite: document.getElementById("sprite"),
  types: document.getElementById("types"),
  abilities: document.getElementById("abilities"),
  stats: document.getElementById("stats"),
  prevPreviewImg: document.getElementById("prevPreviewImg"),
  prevPreviewNumber: document.getElementById("prevPreviewNumber"),
  prevPreviewName: document.getElementById("prevPreviewName"),
  nextPreviewImg: document.getElementById("nextPreviewImg"),
  nextPreviewNumber: document.getElementById("nextPreviewNumber"),
  nextPreviewName: document.getElementById("nextPreviewName"),
  searchForm: document.getElementById("searchForm"),
  searchInput: document.getElementById("searchInput"),
  pokemonSuggestions: document.getElementById("pokemonSuggestions"),
  searchBtn: document.getElementById("searchBtn"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  languageSelect: document.getElementById("languageSelect"),
  languageLabel: document.getElementById("languageLabel"),
  appTitle: document.getElementById("appTitle"),
  appSubtitle: document.getElementById("appSubtitle"),
  prevCardTitle: document.getElementById("prevCardTitle"),
  nextCardTitle: document.getElementById("nextCardTitle"),
  abilitiesTitle: document.getElementById("abilitiesTitle"),
  statsTitle: document.getElementById("statsTitle")
};

let nationalDex = [];
let currentIndex = 0;
let currentLanguage = "en";
const MAX_BASE_STAT = 255;
const pokemonCache = new Map();
const abilityCache = new Map();

function t(key, vars = {}) {
  const dict = I18N[currentLanguage] || I18N.en;
  let text = dict[key] || I18N.en[key] || key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, String(value));
  });
  return text;
}

function translateType(typeName) {
  const dict = TYPE_TRANSLATIONS[currentLanguage] || TYPE_TRANSLATIONS.en;
  return dict[typeName] || TYPE_TRANSLATIONS.en[typeName] || formatName(typeName);
}

async function getLocalizedAbilityName(ability) {
  const abilityUrl = ability?.url;
  const fallback = formatName(ability?.name || "");

  if (!abilityUrl) {
    return fallback;
  }

  if (!abilityCache.has(abilityUrl)) {
    const promise = fetch(abilityUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Ability translation fetch failed");
        }
        return res.json();
      })
      .catch(() => null);
    abilityCache.set(abilityUrl, promise);
  }

  const abilityData = await abilityCache.get(abilityUrl);
  if (!abilityData || !Array.isArray(abilityData.names)) {
    return fallback;
  }

  const languageCode = currentLanguage === "en" ? "en" : currentLanguage;
  const localized = abilityData.names.find(
    (entry) => entry.language && entry.language.name === languageCode
  );

  return localized?.name || fallback;
}

function refreshStaticTexts() {
  document.documentElement.lang = currentLanguage;
  document.title = t("appTitle");
  els.appTitle.textContent = t("appTitle");
  els.appSubtitle.textContent = t("appSubtitle");
  els.languageLabel.textContent = t("languageLabel");
  els.searchInput.placeholder = t("searchPlaceholder");
  els.searchBtn.textContent = t("searchBtn");
  els.prevBtn.textContent = t("prevBtn");
  els.nextBtn.textContent = t("nextBtn");
  els.prevCardTitle.textContent = t("prevCardTitle");
  els.nextCardTitle.textContent = t("nextCardTitle");
  els.abilitiesTitle.textContent = t("abilitiesTitle");
  els.statsTitle.textContent = t("statsTitle");

  if (nationalDex.length) {
    const entry = nationalDex[currentIndex];
    els.kalosNo.textContent = `${t("dexLabel")} ${String(entry.nationalId).padStart(4, "0")}`;
    els.nationalNo.textContent = `${t("totalLabel")}: ${nationalDex.length}`;
  }
}

function readIdFromPokemonUrl(url) {
  const match = url.match(/\/pokemon\/(\d+)\//);
  return match ? Number(match[1]) : null;
}

function formatName(name) {
  return name.replace(/-/g, " ");
}

function setStatus(message) {
  els.status.textContent = message;
}

function clearList(el) {
  el.innerHTML = "";
}

function populateSearchSuggestions() {
  if (!els.pokemonSuggestions) {
    return;
  }

  const fragment = document.createDocumentFragment();

  nationalDex.forEach((entry) => {
    const option = document.createElement("option");
    const prettyName = formatName(entry.speciesName);
    option.value = prettyName;
    option.label = `#${String(entry.nationalId).padStart(4, "0")} ${prettyName}`;
    fragment.appendChild(option);
  });

  els.pokemonSuggestions.innerHTML = "";
  els.pokemonSuggestions.appendChild(fragment);
}

function createItem(text) {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
}

function renderTypes(types) {
  clearList(els.types);
  types.forEach((typeInfo) => {
    const pill = document.createElement("span");
    const type = typeInfo.type.name;
    pill.className = "type-pill";
    pill.textContent = translateType(type);
    pill.style.backgroundColor = TYPE_COLORS[type] || "#64748b";
    els.types.appendChild(pill);
  });
}

async function renderAbilities(abilities) {
  clearList(els.abilities);
  const sortedAbilities = abilities
    .slice()
    .sort((a, b) => Number(a.slot) - Number(b.slot));

  const localizedNames = await Promise.all(
    sortedAbilities.map((abilityInfo) => getLocalizedAbilityName(abilityInfo.ability))
  );

  sortedAbilities.forEach((abilityInfo, index) => {
    const hiddenTag = abilityInfo.is_hidden ? ` ${t("hiddenTag")}` : "";
    els.abilities.appendChild(createItem(`${localizedNames[index]}${hiddenTag}`));
  });
}

function renderStats(stats) {
  clearList(els.stats);
  stats.forEach((statInfo) => {
    const label = formatName(statInfo.stat.name).toUpperCase();
    const baseStat = statInfo.base_stat;
    const percent = Math.min(100, Math.round((baseStat / MAX_BASE_STAT) * 100));

    const li = document.createElement("li");
    li.className = "stat-row";

    const head = document.createElement("div");
    head.className = "stat-head";

    const name = document.createElement("span");
    name.textContent = label;

    const value = document.createElement("span");
    value.textContent = `${baseStat}`;

    head.appendChild(name);
    head.appendChild(value);

    const track = document.createElement("div");
    track.className = "stat-track";

    const fill = document.createElement("div");
    fill.className = "stat-fill";
    fill.style.width = `${percent}%`;

    track.appendChild(fill);
    li.appendChild(head);
    li.appendChild(track);
    els.stats.appendChild(li);
  });
}

function resolveSprite(pokemon) {
  return (
    pokemon.sprites.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.front_default ||
    ""
  );
}

async function fetchPokemonByName(name) {
  if (pokemonCache.has(name)) {
    return pokemonCache.get(name);
  }

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  if (!res.ok) {
    throw new Error("Pokemon not found");
  }

  const pokemon = await res.json();
  pokemonCache.set(name, pokemon);
  return pokemon;
}

function updatePreviewCard(imgEl, numberEl, nameEl, pokemon) {
  imgEl.src = resolveSprite(pokemon);
  imgEl.alt = `${formatName(pokemon.name)} preview`;
  numberEl.textContent = `#${String(pokemon.id).padStart(4, "0")}`;
  nameEl.textContent = formatName(pokemon.name);
}

async function renderNeighborPreviews() {
  if (!nationalDex.length) {
    return;
  }

  const prevIndex = (currentIndex - 1 + nationalDex.length) % nationalDex.length;
  const nextIndex = (currentIndex + 1) % nationalDex.length;
  const prevEntry = nationalDex[prevIndex];
  const nextEntry = nationalDex[nextIndex];

  try {
    const [prevPokemon, nextPokemon] = await Promise.all([
      fetchPokemonByName(prevEntry.speciesName),
      fetchPokemonByName(nextEntry.speciesName)
    ]);

    updatePreviewCard(els.prevPreviewImg, els.prevPreviewNumber, els.prevPreviewName, prevPokemon);
    updatePreviewCard(els.nextPreviewImg, els.nextPreviewNumber, els.nextPreviewName, nextPokemon);
  } catch (err) {
    els.prevPreviewNumber.textContent = "#----";
    els.prevPreviewName.textContent = t("unavailable");
    els.nextPreviewNumber.textContent = "#----";
    els.nextPreviewName.textContent = t("unavailable");
  }
}

async function buildNationalDex() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0");
  if (!res.ok) {
    throw new Error("Failed loading National Dex");
  }

  const data = await res.json();

  return data.results
    .map((entry) => ({
      speciesName: entry.name,
      nationalId: readIdFromPokemonUrl(entry.url)
    }))
    .filter((entry) => Number.isInteger(entry.nationalId))
    .sort((a, b) => a.nationalId - b.nationalId);
}

function findByQuery(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return null;
  }

  const asNumber = Number(query);
  if (!Number.isNaN(asNumber)) {
    return nationalDex.find((p) => p.nationalId === asNumber) || null;
  }

  return (
    nationalDex.find(
      (p) =>
        p.speciesName === query ||
        formatName(p.speciesName).toLowerCase() === query
    ) || null
  );
}

async function showPokemonByIndex(index) {
  if (!nationalDex.length) {
    return;
  }

  currentIndex = (index + nationalDex.length) % nationalDex.length;
  const entry = nationalDex[currentIndex];

  setStatus(t("loadingPokemon", { name: formatName(entry.speciesName) }));

  try {
    const pokemon = await fetchPokemonByName(entry.speciesName);
    els.kalosNo.textContent = `${t("dexLabel")} ${String(entry.nationalId).padStart(4, "0")}`;
    els.nationalNo.textContent = `${t("totalLabel")}: ${nationalDex.length}`;
    els.name.textContent = formatName(pokemon.name);
    els.sprite.src = resolveSprite(pokemon);
    els.sprite.alt = `${formatName(pokemon.name)} sprite`;

    renderTypes(pokemon.types);
    await renderAbilities(pokemon.abilities);
    renderStats(pokemon.stats);
    await renderNeighborPreviews();

    setStatus(t("showing", { current: currentIndex + 1, total: nationalDex.length }));
  } catch (err) {
    setStatus(t("loadPokemonError"));
  }
}

function bindEvents() {
  els.searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const result = findByQuery(els.searchInput.value);
    if (!result) {
      setStatus(t("noMatch"));
      return;
    }

    const index = nationalDex.findIndex((p) => p.speciesName === result.speciesName);
    if (index >= 0) {
      await showPokemonByIndex(index);
    }
  });

  els.prevBtn.addEventListener("click", () => {
    showPokemonByIndex(currentIndex - 1);
  });

  els.nextBtn.addEventListener("click", () => {
    showPokemonByIndex(currentIndex + 1);
  });

  els.languageSelect.addEventListener("change", () => {
    currentLanguage = els.languageSelect.value;
    refreshStaticTexts();

    if (nationalDex.length) {
      showPokemonByIndex(currentIndex);
      return;
    }

    setStatus(t("loadingDex"));
  });
}

async function init() {
  try {
    refreshStaticTexts();
    setStatus(t("loadingDex"));
    nationalDex = await buildNationalDex();
    populateSearchSuggestions();

    if (!nationalDex.length) {
      setStatus(t("emptyDex"));
      return;
    }

    bindEvents();
    await showPokemonByIndex(0);
  } catch (err) {
    setStatus(t("apiError"));
  }
}

init();


