import { getExercises } from "./dataService.js";
import { createExerciseCard } from "./exerciseCards.js";
import { getSavedExerciseIds } from "./savedExercises.js";

const status = document.getElementById("saved-status");
const results = document.getElementById("saved-results");

async function renderSavedExercises() {
    status.textContent = "Loading saved exercises...";
    results.replaceChildren();

    try {
        const { exercises } = await getExercises();
        const savedIds = new Set(getSavedExerciseIds());
        const saved = exercises.filter(function (exercise) {
            return savedIds.has(exercise.id);
        });

        if (saved.length === 0) {
            status.textContent = "You have no saved exercises yet.";
            return;
        }

        status.textContent = "Showing " + saved.length + " saved exercises.";
        saved.forEach(function (exercise) {
            results.appendChild(createExerciseCard(exercise, renderSavedExercises));
        });
    } catch (error) {
        console.error("Could not load saved exercises:", error);
        status.textContent = "Could not load saved exercises. Please try again later.";
    }
}

renderSavedExercises();
