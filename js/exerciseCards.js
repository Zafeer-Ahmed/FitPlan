import { getSavedExerciseIds, toggleSavedExercise } from "./savedExercises.js";

export function createExerciseCard(exercise, onSavedChange) {
    const card = document.createElement("article");
    card.className = "card";

    if (exercise.image) {
        const image = document.createElement("img");
        image.src = exercise.image;
        image.alt = exercise.name;
        image.loading = "lazy";
        card.appendChild(image);
    }

    const title = document.createElement("h3");
    title.textContent = exercise.name;
    card.appendChild(title);

    const tags = document.createElement("p");
    tags.textContent = [exercise.muscle, exercise.equipment, exercise.level].join(" · ");
    card.appendChild(tags);

    const details = document.createElement("a");
    details.href = "exercise.html?id=" + encodeURIComponent(exercise.id);
    details.textContent = "Details";
    card.appendChild(details);

    const saveButton = document.createElement("button");
    const saveStatus = document.createElement("p");
    saveStatus.setAttribute("role", "status");

    function updateSaveButton(isSaved) {
        saveButton.textContent = isSaved ? "Remove from saved" : "Save exercise";
        saveButton.setAttribute("aria-pressed", String(isSaved));
    }

    updateSaveButton(getSavedExerciseIds().includes(exercise.id));
    saveButton.addEventListener("click", function () {
        try {
            updateSaveButton(toggleSavedExercise(exercise.id));
            saveStatus.textContent = "";
            if (onSavedChange) onSavedChange();
        } catch (error) {
            console.error("Could not update saved exercises:", error);
            saveStatus.textContent = "Could not save this exercise. Please try again.";
        }
    });

    card.append(saveButton, saveStatus);
    return card;
}
