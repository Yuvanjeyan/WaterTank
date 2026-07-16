const button = document.getElementById("calculateBtn");
button.addEventListener("click", solve);
function solve() {
    const input = document.getElementById("inputArray").value;
    let arr = input.split(",");
    arr = arr.map(Number);
    if (arr.some(isNaN)) {
        alert("Please enter valid numbers.");
        return;
    }
    const answer = trapRainWater(arr);
    document.getElementById("waterResult").innerHTML = answer.total;
    drawSVG(arr, answer.water);
}

function trapRainWater(height) {
    const n = height.length;
    const left = new Array(n);
    const right = new Array(n);
    left[0] = height[0];

    for (let i = 1; i < n; i++) {
        left[i] = Math.max(left[i - 1], height[i]);
    }

    right[n - 1] = height[n - 1];

    for (let i = n - 2; i >= 0; i--) {
        right[i] = Math.max(right[i + 1], height[i]);
    }

    let total = 0;
    let water = [];

    for (let i = 0; i < n; i++) {
        water[i] = Math.max(0,
            Math.min(left[i], right[i]) - height[i]
        );
        total += water[i];
    }

    return {
        total,
        water
    };
}

function drawSVG(blocks, water) {
    const size = 50;
    const maxHeight = Math.max(...blocks.map((v, i) => v + water[i]));
    const width = blocks.length * size;
    const height = maxHeight * size;
    let svg = `<svg width="${width}" height="${height}">`;

    for (let i = 0; i < blocks.length; i++) {
        const x = i * size;
        for (let j = 0; j < blocks[i]; j++) {
            svg += `
            <rect
            x="${x}"
            y="${height - (j + 1) * size}"
            width="${size}"
            height="${size}"
            fill="#FFD700"
            stroke="#333"/>
            `;
        }

        for (let j = 0; j < water[i]; j++) {
            svg += `
            <rect
            x="${x}"
            y="${height - (blocks[i] + j + 1) * size}"
            width="${size}"
            height="${size}"
            fill="#00BFFF"
            stroke="#333"/>
            `;
        }
    }
    svg += "</svg>";
    document.getElementById("svgContainer").innerHTML = svg;
}


const themeBtn = document.getElementById("themeBtn");

// Restore saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light Mode";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "Light Mode";

    } else {

        localStorage.setItem("theme", "light");
        themeBtn.textContent = "Dark Mode";

    }

});

solve();