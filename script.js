function addZero(x) {
    return x < 10 ? "0" + x : x;
}

function updateClock() {
    const t = new Date();

    const h = t.getHours();
    const m = t.getMinutes();
    const s = t.getSeconds();

    let output = "";

    if (h > 0) {
        output += addZero(h) + ":";
    }

    if (m > 0 || h > 0) {
        output += addZero(m) + ":";
    }

    output += addZero(s);

    document.getElementById("clock").textContent = output;

    setTimeout(updateClock, 1000);
}

updateClock();
