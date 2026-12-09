import { getExercises } from "./dataService.js";
import { createExerciseCard } from "./exerciseCards.js";

const anatomy = document.getElementById("anatomy-svg");
const title = document.getElementById("muscle-title");
const status = document.getElementById("muscle-status");
const results = document.getElementById("muscle-results");

let exercisesPromise;

function getAllExercises() {
    if (!exercisesPromise) {
        exercisesPromise = getExercises().then(function (data) {
            return data.exercises;
        });
    }
    return exercisesPromise;
}

async function showExercises(muscle, label) {
    document.getElementById("anatomy-layout").classList.add("has-selection");
    document.getElementById("muscle-exercises").hidden = false;
    title.textContent = label + " exercises";
    status.textContent = "Loading exercises...";
    results.replaceChildren();

    try {
        const exercises = await getAllExercises();
        const matches = exercises.filter(function (exercise) {
            return exercise.muscle === muscle;
        });

        if (matches.length === 0) {
            status.textContent = "No exercises found for this muscle group.";
            return;
        }

        status.textContent = "Showing " + matches.length + " exercises.";
        matches.forEach(function (exercise) {
            results.appendChild(createExerciseCard(exercise));
        });
    } catch (error) {
        console.error("Could not load exercises for the selected muscle:", error);
        status.textContent = "Could not load exercises. Please try again later.";
    }
}

function connectMuscleSelection() {
    const svgDocument = anatomy.contentDocument;
    if (!svgDocument) {
        status.textContent = "Could not load the muscle diagram.";
        return;
    }

    svgDocument.querySelectorAll(".muscle[data-muscle]").forEach(function (shape) {
        const select = function () {
            showExercises(shape.dataset.muscle, shape.getAttribute("aria-label") || shape.dataset.muscle);
        };

        shape.addEventListener("click", select);
        shape.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                select();
            }
        });
    });
}

anatomy.addEventListener("load", connectMuscleSelection);
if (anatomy.contentDocument && anatomy.contentDocument.querySelector(".muscle[data-muscle]")) {
    connectMuscleSelection();
}
