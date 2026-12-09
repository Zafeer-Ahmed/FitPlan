const STORAGE_KEY = "fitplan-saved-exercises";

export function getSavedExerciseIds() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(saved) ? saved.filter(function (id) {
            return typeof id === "string";
        }) : [];
    } catch (error) {
        console.error("Could not read saved exercises:", error);
        return [];
    }
}

export function toggleSavedExercise(id) {
    const saved = getSavedExerciseIds();
    const index = saved.indexOf(id);
    const isSaved = index === -1;

    if (isSaved) {
        saved.push(id);
    } else {
        saved.splice(index, 1);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    return isSaved;
}
