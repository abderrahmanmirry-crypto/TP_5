let QUESTIONS = [
    ["Quelle est la capitale de la France ?", "Paris"],
    ["2 + 2 = ?", "4"],
    ["Quelle est la couleur du ciel ?", "bleu"],
    ["Combien de jours dans une semaine ?", "7"],
    ["Quel langage utilise prompt() ?", "JavaScript"]
];
function lancerQuiz() {
    let score = 0;
    for (let i = 0; i < QUESTIONS.length; i++) {
        let question = QUESTIONS[i][0];
        let Correcte = QUESTIONS[i][1];

        let reponse = prompt(question);

        if (reponse === Correcte) {
            alert("Réponse juste");
            score++;
        } else {
            alert("Réponse fausse");
        }
    }
    alert("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
}