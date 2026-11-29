
let elapsed = 0;
let startTime = 0;
let running = false;
let interval = null;
let lapCount = 0;

const display = document.getElementById("display");
const msDisplay = document.getElementById("ms");
const laps = document.getElementById("laps");

function getTime() {
    if (running) {
        return elapsed + (performance.now() - startTime);
    }
    return elapsed;
}

function render() {
    const time = getTime();

    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    display.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    msDisplay.textContent =
        String(milliseconds).padStart(2, "0");
}

function start() {
    if (running) return;

    running = true;
    startTime = performance.now();

    interval = setInterval(render, 10);
    render();
}

function pause() {
    if (!running) return;

    elapsed = getTime();
    running = false;

    clearInterval(interval);
    interval = null;

    render();
}

function reset() {
    running = false;

    clearInterval(interval);
    interval = null;

    elapsed = 0;
    lapCount = 0;

    laps.innerHTML =
        '<li class="empty">No laps recorded yet</li>';

    render();
}

function lap() {
    if (!running) return;

    lapCount++;

    if (lapCount === 1) {
        laps.innerHTML = "";
    }

    const time = getTime();

    const h = Math.floor(time / 3600000);
    const m = Math.floor((time % 3600000) / 60000);
    const s = Math.floor((time % 60000) / 1000);
    const ms = Math.floor((time % 1000) / 10);

    const item = document.createElement("li");

    const name = document.createElement("span");
    name.textContent = "Lap " + lapCount;

    const value = document.createElement("span");

    value.textContent =
        String(h).padStart(2, "0") + ":" +
        String(m).padStart(2, "0") + ":" +
        String(s).padStart(2, "0") + "." +
        String(ms).padStart(2, "0");

    item.appendChild(name);
    item.appendChild(value);

    laps.prepend(item);
}

document.getElementById("startBtn")
    .addEventListener("click", start);

document.getElementById("pauseBtn")
    .addEventListener("click", pause);

document.getElementById("resetBtn")
    .addEventListener("click", reset);

document.getElementById("lapBtn")
    .addEventListener("click", lap);

render();
