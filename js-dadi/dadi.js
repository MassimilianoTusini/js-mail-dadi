// Dichiarazione di due variabili per il lancio dei dadi
let userScore
let pcScore

// Assegnazione numero casuale da 1 a 6 alle variabili
userScore = Math.floor(Math.random() * 6) + 1;
pcScore = Math.floor(Math.random() * 6) + 1;

// Risultato lancio dei dadi in console
console.log(`L'utente ha lanciato il dado ed è uscito: ${userScore}`);
console.log(`Il computer ha lanciato il dado ed è uscito: ${pcScore}`);

// Condizione if, else per dichiare il vincitore del lancio dei dadi e mandarlo in console
if (userScore > pcScore){
    console.log("Il vincitore è l'utente, complimenti!");

} else if (userScore < pcScore){
    console.log("Il vincitore è il computer, peccato!")

} else {
    console.log("Pareggio! Rilanciate i dadi")
}