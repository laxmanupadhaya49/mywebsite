function nextQuestion() {

    document.querySelector("h2").innerText =
        "Will you come for a morning walk with Laxman? 🌅";

    let buttons = document.querySelectorAll("button");

    buttons[0].innerText = "YES ❤️";
    buttons[0].onclick = congratulations;

    buttons[1].innerText = "NO 🙈";
    buttons[1].onclick = moveNo;
}

function notYet() {
    alert("First, let's eat something! 😂");
}

function moveNo() {
    let noButton = document.querySelectorAll("button")[1];

    noButton.style.position = "fixed";
    noButton.style.left = Math.random() * 70 + "%";
    noButton.style.top = Math.random() * 70 + "%";
}

function congratulations() {
    document.body.innerHTML = `
        <h1>Congratulations, Lemina! 🎉❤️</h1>
        <h2>Welcome to the morning walk with Laxman! 🌅</h2>
        <p>Get ready for a beautiful morning! 😊</p>
    `;
}
