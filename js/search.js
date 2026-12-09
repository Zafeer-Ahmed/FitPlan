import { getExercises } from "./dataService.js";
import { createExerciseCard } from "./exerciseCards.js";

const MAX_SHOWN = 60;

const q = document.getElementById("q");
const muscle = document.getElementById("muscle");
const equipment = document.getElementById("equipment");
const level = document.getElementById("level");
const status = document.getElementById("status");
const results = document.getElementById("results");

let all = [];

function render() {
    const text = q.value.trim().toLowerCase();

    const matches = all.filter(function (ex) {
        return (!text || ex.name.toLowerCase().includes(text)) &&
               (!muscle.value || ex.muscle === muscle.value) &&
               (!equipment.value || ex.equipment === equipment.value) &&
               (!level.value || ex.level === level.value);
    });

    results.replaceChildren();

    if (matches.length === 0) {
        status.textContent = "No exercises match your filters.";
        return;
    }

    status.textContent = "Showing " + Math.min(matches.length, MAX_SHOWN) +
                         " of " + matches.length + " exercises.";
    matches.slice(0, MAX_SHOWN).forEach(function (ex) {
        results.appendChild(createExerciseCard(ex));
    });
}

async function start() {
    status.textContent = "Loading exercises...";
    try {
        const data = await getExercises();
        all = data.exercises;

        // Fill the equipment dropdown from the data
        const types = Array.from(new Set(all.map(function (e) { return e.equipment; }))).sort();
        types.forEach(function (t) {
            const opt = document.createElement("option");
            opt.value = t;
            opt.textContent = t;
            equipment.appendChild(opt);
        });

        // Preselect the muscle clicked on the anatomy (?muscle=chest)
        const wanted = new URLSearchParams(window.location.search).get("muscle");
        if (wanted) muscle.value = wanted;

        render();
        if (data.source === "local") {
            status.textContent += " (offline mode: limited local list)";
        }
    } catch (err) {
        console.error(err);
        status.textContent = "Could not load exercises. Please try again later.";
    }
}

[q, muscle, equipment, level].forEach(function (el) {
    el.addEventListener("input", render);
});

document.getElementById("filters").addEventListener("submit", function (e) {
    e.preventDefault();
});

start();