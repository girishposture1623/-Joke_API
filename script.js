const p = document.getElementById('joke');
const any = document.getElementById('any');
const custom = document.getElementById('Custom');
const p1s = document.querySelectorAll(".p1");
const box = document.querySelectorAll('.category');

async function getJokes() {
    let category = "Any";
    if (custom.checked) {
        const selected = Array.from(box)
            .filter(b => b.checked)
            .map(b => b.value);
        category = selected.join(",");
    }

    const response = await fetch(`https://v2.jokeapi.dev/joke/${category}`);
    const data = await response.json();
    console.log(data)

    if (data.type === "single") {
        p.innerText = data.joke;
    } else if (data.type === "twopart") {
        p.innerText = `${data.setup}\n${data.delivery}`;
    }
}

function Custom() {
    if (custom.checked) {
        p1s.forEach(el => el.style.color = "black");
    } else {
        p1s.forEach(el => el.style.color = "gray");
    }
}
Custom();
