import { getExerciseById } from "./dataService.js";

const status = document.getElementById("status");
const container = document.getElementById("exercise");

function addDetail(parent, label, value) {
    const item = document.createElement("p");
    item.textContent = label + ": " + value;
    parent.appendChild(item);
}

async function start() {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) {
        status.textContent = "Exercise not found.";
        return;
    }

    try {
        const exercise = await getExerciseById(id);
        if (!exercise) {
            status.textContent = "Exercise not found.";
            return;
        }

        const title = document.createElement("h1");
        title.textContent = exercise.name;
        container.appendChild(title);

        if (exercise.image) {
            const image = document.createElement("img");
            image.src = exercise.image;
            image.alt = exercise.name;
            image.loading = "lazy";
            container.appendChild(image);
        }

        addDetail(container, "Muscle", exercise.muscle);
        addDetail(container, "Equipment", exercise.equipment);
        addDetail(container, "Difficulty", exercise.level);
        addDetail(container, "Category", exercise.category);

        const heading = document.createElement("h2");
        heading.textContent = "Instructions";
        container.appendChild(heading);

        const instructions = document.createElement("ol");
        exercise.instructions.forEach(function (instruction) {
            const item = document.createElement("li");
            item.textContent = instruction;
            instructions.appendChild(item);
        });
        container.appendChild(instructions);

        status.textContent = "";
        container.hidden = false;
        document.title = "FitPlan | " + exercise.name;
    } catch (err) {
        console.error(err);
        status.textContent = "Could not load exercise details. Please try again later.";
    }
}

start();
