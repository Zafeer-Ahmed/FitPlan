const BASE = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/";
const API_URL = BASE + "dist/exercises.json";
const IMAGE_BASE = BASE + "exercises/";
const LOCAL_URL = "data/exercises.json";
const CACHE_KEY = "fitplan-exercises";
const CACHE_TTL = 24 * 60 * 60 * 1000; // 1 day

// The API's muscle names -> your 13 anatomy groups
const MUSCLE_MAP = {
    abdominals: "core", quadriceps: "quads", adductors: "quads",
    lats: "lats", "middle back": "lats", "lower back": "lower-back",
    traps: "traps", neck: "traps", abductors: "glutes",
    shoulders: "shoulders", chest: "chest", biceps: "biceps",
    triceps: "triceps", forearms: "forearms", glutes: "glutes",
    hamstrings: "hamstrings", calves: "calves"
};

const EQUIPMENT_MAP = {
    "body only": "Bodyweight", barbell: "Barbell", dumbbell: "Dumbbell",
    cable: "Cable", machine: "Machine", kettlebells: "Kettlebell",
    bands: "Band", "medicine ball": "Medicine ball",
    "exercise ball": "Exercise ball", "foam roll": "Foam roll"
};

const LEVEL_MAP = {
    beginner: "Beginner", intermediate: "Intermediate", expert: "Advanced"
};

// Turn a raw record into the shape the rest of the app uses
function normalise(raw) {
    return {
        id: raw.id,
        name: raw.name,
        muscle: MUSCLE_MAP[raw.primaryMuscles[0]] || "other",
        equipment: EQUIPMENT_MAP[raw.equipment] || "Other",
        level: LEVEL_MAP[raw.level] || "Beginner",
        category: raw.category,
        instructions: raw.instructions,
        image: raw.images && raw.images.length ? IMAGE_BASE + raw.images[0] : ""
    };
}

function readCache() {
    try {
        const saved = JSON.parse(localStorage.getItem(CACHE_KEY));
        if (saved && Date.now() - saved.time < CACHE_TTL) return saved.list;
    } catch (err) { /* ignore a broken cache */ }
    return null;
}

function writeCache(list) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), list }));
    } catch (err) { /* storage full: skip caching */ }
}

async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(url + " returned " + res.status);
    return res.json();
}

let memory = null; // so every call on one page reuses the same result

// Returns { exercises: [...], source: "cache" | "api" | "local" }
export async function getExercises() {
    if (memory) return memory;

    const cached = readCache();
    if (cached) {
        memory = { exercises: cached, source: "cache" };
        return memory;
    }

    const local = (await fetchJson(LOCAL_URL)).map(normalise);

    let api = [];
    try {
        api = (await fetchJson(API_URL)).map(normalise);
    } catch (err) {
        console.warn("API failed, using local data:", err);
    }

    // Merge: API first, then add local ones the API doesn't have
    const ids = new Set(api.map(function (e) { return e.id; }));
    const merged = api.concat(local.filter(function (e) { return !ids.has(e.id); }));

    if (api.length) writeCache(merged);
    memory = { exercises: merged, source: api.length ? "api" : "local" };
    return memory;
}

export async function getExerciseById(id) {
    const { exercises } = await getExercises();
    return exercises.find(function (e) { return e.id === id; });
}