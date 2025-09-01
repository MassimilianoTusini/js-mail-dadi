// lista di invitati: Usare un array pre creare una lista di invitati
let lista = ["email1@mail.com","email2@mail.com","email3@mail.com","email4@mail.com","email5@mail.com","email6@mail.com","email7@mail.com","email8@mail.com","email9@mail.com","email10@mail.com",];

// Chiedere all'utente la sua mail
const userEmail = prompt("Insercisci la tua mail")

// Dichiarazione di variabile false da cambiare se viene trovata una mail corrispondente
let invitato = false

// Iniziare un ciclo for per confrontare la mail inserita con quelle presenti nell'array
// Aggiungere condizione if per cambiare la variabile booleana se viene trovata una corrispondenza
for (let i = 0; i < lista.length; i++){
    if (userEmail === lista[i]){
        invitato = true
    }
}

// Aggiungere condizione if per mandare in console il risultato finale
if (invitato){
    console.log("Sei nella lista degli invitati, benvenuto/a :D")
} else {
    console.log("Mi dispiace, non fai parte degli invitati")
}