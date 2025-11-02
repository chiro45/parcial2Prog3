export interface Character {
  id: number;
  name: string;
  image: string;
  occupation: string;
  firstAppearance?: string;
  voicedBy?: string;
}

export interface APIResponse {
  results: Character[];
}

/**
 * Type para el estado de la aplicación
 */
export type AppState = {
  characters: Character[];
  filteredCharacters: Character[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  itemsPerPage: number;
  sortOrder: "asc" | "desc" | null;
  searchTerm: string;
  theme: "light" | "dark";
};

/**
 * Type para el orden de clasificación
 */
export type SortOrder = "asc" | "desc";

/**
 * Constantes de la aplicación
 */
export const CONSTANTS = {
  API_URL: "https://thesimpsonsapi.com/api/characters",
  ITEMS_PER_PAGE: 20,
  STORAGE_KEYS: {
    THEME: "simpsons-theme",
    SORT: "simpsons-sort",
  },
} as const;

const state: AppState = {
  characters: [],
  filteredCharacters: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  itemsPerPage: CONSTANTS.ITEMS_PER_PAGE,
  sortOrder: null,
  searchTerm: "",
  theme: "light",
};

// ===============================================
// ELEMENTOS DEL DOM
// ===============================================

const elements = {
  searchInput: document.querySelector<HTMLInputElement>("#searchInput")!,
  loader: document.querySelector<HTMLDivElement>("#loader")!,
  errorMessage: document.querySelector<HTMLDivElement>("#errorMessage")!,
  charactersGrid: document.querySelector<HTMLDivElement>("#charactersGrid")!,
  noResults: document.querySelector<HTMLDivElement>("#noResults")!,
  sortButton: document.querySelector<HTMLButtonElement>("#sortButton")!,
  themeToggle: document.querySelector<HTMLButtonElement>("#themeToggle")!,
  pagination: document.querySelector<HTMLDivElement>("#pagination")!,
  prevPage: document.querySelector<HTMLButtonElement>("#prevPage")!,
  nextPage: document.querySelector<HTMLButtonElement>("#nextPage")!,
  currentPage: document.querySelector<HTMLSpanElement>("#currentPage")!,
  totalPages: document.querySelector<HTMLSpanElement>("#totalPages")!,
};

// ===============================================
// FUNCIONES PRINCIPALES
// ===============================================

/**
 * Obtiene los personajes desde la API
 */
const fetchCharacters = async (): Promise<Character[]> => {
  try {
    updateUIState({ isLoading: true, error: null });

    const response = await fetch(CONSTANTS.API_URL);

    if (!response.ok) {
      throw new Error(
        `Error HTTP: ${response.status} - ${response.statusText}`
      );
    }

    const data: APIResponse = await response.json();

    if (Array.isArray(data.results)) {
      return data.results as Character[];
    } else if (data && Array.isArray(data.results)) {
      return data.results as Character[];
    } else {
      throw new Error(
        "Formato de respuesta inválido: se esperaba un array de personajes"
      );
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Error desconocido al cargar los datos";

    updateUIState({ error: errorMessage });
    throw error;
  } finally {
    updateUIState({ isLoading: false });
  }
};

/**
 * Renderiza los personajes en el grid
 */
const renderCharacters = (characters: Character[]): void => {
  elements.charactersGrid.innerHTML = "";

  if (characters.length === 0) {
    elements.noResults.style.display = "block";
    elements.pagination.style.display = "none";
    return;
  }

  elements.noResults.style.display = "none";

  const startIndex = (state.currentPage - 1) * state.itemsPerPage;
  const endIndex = startIndex + state.itemsPerPage;
  const paginatedCharacters = characters.slice(startIndex, endIndex);

  paginatedCharacters.forEach((character, index) => {
    const card = createCharacterCard(character);
    card.style.animationDelay = `${index * 0.05}s`;
    card.classList.add("fade-in");
    elements.charactersGrid.appendChild(card);
  });

  updatePagination(characters.length);
};

/**
 * Crea una card para un personaje
 */
const createCharacterCard = (character: Character): HTMLElement => {
  const card = document.createElement("article");
  card.className = "character-card";

  const imageUrl =
    `https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp` || "";
  const name = character.name || "Nombre desconocido";
  const occupation = character.occupation || "Ocupación desconocida";

  const firstAppearance = character.firstAppearance
    ? character.firstAppearance
    : "No disponible";
  const voicedBy = character.voicedBy ? character.voicedBy : "No disponible";

  card.innerHTML = `
        <div class="character-card__image-container">
            <img 
                src="${imageUrl}" 
                alt="${name}" 
                class="character-card__image"
                loading="lazy"
                onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'character-card__image character-card__image--error\\'>😊</div>'"
            >
        </div>
        <div class="character-card__content">
            <h2 class="character-card__name">${name}</h2>
            <p class="character-card__occupation">${occupation}</p>
            <div class="character-card__info">
                <small>Primera aparición: ${firstAppearance}</small><br>
                <small>Voz: ${voicedBy}</small>
            </div>
        </div>
    `;

  return card;
};

/**
 * Filtra los personajes según el término de búsqueda
 */
const filterCharacters = (searchTerm: string): void => {
  state.searchTerm = searchTerm.toLowerCase().trim();

  if (!state.searchTerm) {
    state.filteredCharacters = [...state.characters];
  } else {
    state.filteredCharacters = state.characters.filter((character) => {
      const nameMatch = character.name.toLowerCase().includes(state.searchTerm);
      const occupationMatch = character.occupation
        ?.toLowerCase()
        .includes(state.searchTerm);
      return nameMatch || occupationMatch;
    });
  }

  if (state.sortOrder) {
    sortCharacters(state.sortOrder);
  }

  state.currentPage = 1;
  renderCharacters(state.filteredCharacters);
};

/**
 * Ordena los personajes alfabéticamente
 */
const sortCharacters = (order: SortOrder): void => {
  state.sortOrder = order;

  state.filteredCharacters.sort((a: Character, b: Character) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();

    return order === "asc"
      ? nameA.localeCompare(nameB)
      : nameB.localeCompare(nameA);
  });
};

/**
 * Actualiza el estado de la UI
 */
const updateUIState = (newState: Partial<AppState>): void => {
  Object.assign(state, newState);

  if (state.isLoading) {
    elements.loader.classList.add("loader--active");
  } else {
    elements.loader.classList.remove("loader--active");
  }

  if (state.error) {
    elements.errorMessage.textContent = `❌ ${state.error}`;
    elements.errorMessage.classList.add("error-message--active");
  } else {
    elements.errorMessage.classList.remove("error-message--active");
  }
};

/**
 * Actualiza los controles de paginación
 */
const updatePagination = (totalItems: number): void => {
  const totalPages = Math.ceil(totalItems / state.itemsPerPage);

  if (totalPages <= 1) {
    elements.pagination.style.display = "none";
    return;
  }

  elements.pagination.style.display = "flex";
  elements.currentPage.textContent = state.currentPage.toString();
  elements.totalPages.textContent = totalPages.toString();

  elements.prevPage.disabled = state.currentPage === 1;
  elements.nextPage.disabled = state.currentPage === totalPages;
};

/**
 * Cambia el tema de la aplicación
 */
const toggleTheme = (): void => {
  state.theme = state.theme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  elements.themeToggle.textContent = state.theme === "light" ? "🌙" : "☀️";
  localStorage.setItem(CONSTANTS.STORAGE_KEYS.THEME, state.theme);
};

/**
 * Carga el tema guardado
 */
const loadSavedTheme = (): void => {
  const savedTheme = localStorage.getItem(CONSTANTS.STORAGE_KEYS.THEME) as
    | "light"
    | "dark"
    | null;

  if (savedTheme) {
    state.theme = savedTheme;
    document.documentElement.setAttribute("data-theme", state.theme);
    elements.themeToggle.textContent = state.theme === "light" ? "🌙" : "☀️";
  }
};

// ===============================================
// EVENT LISTENERS
// ===============================================

const setupEventListeners = (): void => {
  const debouncedSearch = (e: Event) => {
    const target = e.target as HTMLInputElement;
    filterCharacters(target.value);
  };

  elements.searchInput.addEventListener("input", debouncedSearch);

  elements.sortButton.addEventListener("click", () => {
    const newOrder: SortOrder = state.sortOrder === "asc" ? "desc" : "asc";
    sortCharacters(newOrder);
    renderCharacters(state.filteredCharacters);

    elements.sortButton.textContent = newOrder === "asc" ? "A-Z ↓" : "Z-A ↑";
    localStorage.setItem(CONSTANTS.STORAGE_KEYS.SORT, newOrder);
  });

  elements.themeToggle.addEventListener("click", toggleTheme);

  elements.prevPage.addEventListener("click", () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderCharacters(state.filteredCharacters);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  elements.nextPage.addEventListener("click", () => {
    const totalPages = Math.ceil(
      state.filteredCharacters.length / state.itemsPerPage
    );
    if (state.currentPage < totalPages) {
      state.currentPage++;
      renderCharacters(state.filteredCharacters);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
};

// ===============================================
// INICIALIZACIÓN
// ===============================================

const initApp = async (): Promise<void> => {
  try {
    loadSavedTheme();
    setupEventListeners();

    const characters = await fetchCharacters();

    state.characters = characters;
    state.filteredCharacters = [...characters];

    const savedSort = localStorage.getItem(
      CONSTANTS.STORAGE_KEYS.SORT
    ) as SortOrder | null;
    if (savedSort) {
      sortCharacters(savedSort);
      elements.sortButton.textContent = savedSort === "asc" ? "A-Z ↓" : "Z-A ↑";
    }

    renderCharacters(state.filteredCharacters);
  } catch (error) {
    console.error("Error al inicializar la aplicación:", error);
    updateUIState({
      error:
        "No se pudieron cargar los personajes. Por favor, recarga la página.",
    });
  }
};

// Easter egg: Konami Code
const konamiCode = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
let konamiIndex = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      alert("¡D'oh! ¡Has desbloqueado el modo Homer! 🍩");
      document.body.style.fontFamily = "Comic Sans MS, cursive";
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

// Iniciar la aplicación cuando el DOM esté listo
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
