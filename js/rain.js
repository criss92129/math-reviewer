let rainInterval;

const { 
    rain, 
    rainToggle,
} = $.id;

const rainSettings = {
    spawnRate: 25,

    dropsPerSpawn: 1,

    minSpeed: 1.4,
    maxSpeed: 2.0,

    minHeight: 30,
    maxHeight: 50
};

// for when it is minimized, it stops, so the little lag spike doesn't happen
addEveLis(document, "visibilitychange", () => {
    if (document.hidden)
        stopRain();
    else if (rainToggle.checked)
        startRain();
});

function spawnDrop(){

    const { "div": drop } = $.element;

    drop.className = "drop";

    drop.style.left = `${Math.random() * window.innerWidth}px`;

    const r = Math.random();

    let angle;

    if (r < 0.075) 
        angle = -6;
    else if (r < 0.15) 
        angle = -3;
    else if (r < 0.85) 
        angle = -0.5 + Math.random();
    else if (r < 0.925) 
        angle = 3;
    else 
        angle = 6;

    drop.style.opacity = 0.15 + Math.random() * 0.2;
    
    drop.style.setProperty("--angle", `${angle}deg`);

    const duration =
        rainSettings.minSpeed +
        Math.random() *
        (rainSettings.maxSpeed - rainSettings.minSpeed);

    drop.style.animationDuration = `${duration}s`;

    const h = (Math.random() + Math.random()) / 2;

    drop.style.height = `${rainSettings.minHeight + h * (rainSettings.maxHeight - rainSettings.minHeight)}px`;

    rain.appendChild(drop);

    setTimeout(() => 
       drop.remove()
    , duration * 1000 + 500);

}

onChange(rainToggle, () => {
    if (rainToggle.checked)
        startRain();
    else 
        stopRain();
});

// Start immediately if checked by default
if (rainToggle.checked) startRain();

// prevents more than 1 intervals of rain
function startRain(){
    if (rainInterval) return;
    rainInterval = setInterval(() => {
        for (let i = 0; i < rainSettings.dropsPerSpawn; i++){
            spawnDrop();
        }
    }, rainSettings.spawnRate);
}

function stopRain(){
    clearInterval(rainInterval);
    rainInterval = null;
}