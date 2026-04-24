let secret = Math.floor(Math.random() * 10) + 1;
let guess;
let attempts = 0;
do {
    guess = Number(prompt("Devinez un nombre entre 1 et 10 :"));
    attempts++;

    if (guess < secret) {
        alert("Plus grand !");
    } else if (guess > secret) {
        alert("Plus petit !");
    } else {
        alert("Bravo ! Vous avez trouvé le nombre.");
    }
} while (guess !== secret);

alert("Score : " + attempts + " tentatives");