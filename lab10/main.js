// COSC 219 — Lab 10 · main.js

import { withState } from "./api.js";

const panels = {
  loading: document.querySelector("#state-loading"),
  loaded: document.querySelector("#state-loaded"),
  empty: document.querySelector("#state-empty"),
  error: document.querySelector("#state-error")
};

const search = document.querySelector("#search");
const rating = document.querySelector("#rating");
const loadButton = document.querySelector("#load");
const errorMessage = document.querySelector("#error-message");

const DATA_URL = "data/trails.json";

function show(state) {
  for (const [name, panel] of Object.entries(panels)) {
    panel.classList.toggle("d-none", name !== state);
  }
}

function card(trail) {
  const col = document.createElement("div");
  col.className = "col";

  const box = document.createElement("div");
  box.className = "card h-100";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h2");
  title.className = "card-title h5";
  title.textContent = trail.name;

  const description = document.createElement("p");
  description.className = "card-text";
  description.textContent =
    `${trail.km} km · ${trail.rating} · ${trail.gain} m elevation gain`;

  body.append(title, description);
  box.append(body);
  col.append(box);

  return col;
}

async function load(url) {
  loadButton.disabled = true;

  try {
    await withState(url, {

      onLoading: () => show("loading"),

      onLoaded: trails => {
        const name = search.value.trim().toLowerCase();
        const selectedRating = rating.value;

        const matches = trails.filter(trail =>
          trail.name.toLowerCase().includes(name) &&
          (selectedRating === "all" ||
           trail.rating === selectedRating)
        );

        panels.loaded.replaceChildren();

        for (const trail of matches) {
          panels.loaded.append(card(trail));
        }

        show(matches.length === 0 ? "empty" : "loaded");
      },

      onEmpty: () => show("empty"),

      onError: message => {
        errorMessage.textContent = message;
        show("error");
      }
    });

  } finally {
    loadButton.disabled = false;
  }
}

loadButton.addEventListener("click", () => load(DATA_URL));

load(DATA_URL);
