// Exercice 1

let courses = ["lait", "Pain", "Beurre"];

courses.push("Oeufs");
courses.pop("Oeufs");
courses.unshift("Café");
courses.shift("Café");
console.log(courses);

// Exercice 2

let fruits = ["Pomme", "Banane", "Mangue", "Cerise"];
console.log(fruits.includes("Mangue"));
console.log(fruits.indexOf("Banane"));
console.log(fruits.indexOf("Poire"));

//Exercice 3

let jours = ["Lundi", "Mardi", "Jeudi", "Vendredi"];
jours.splice(2, 0, "Mercredi");

function premiersJours(jours) {
    let tabpremierJours = [];

    for (let i = 0; i <= jours.length; i++) {
        if (i < 3){
            tabpremierJours.push(jours[i]);

        }
  }

  return tabpremierJours;
}

let result = premiersJours(jours);
console.log(result);

let newjours = jours.slice(0, 3);
console.log(jours);


//Exercice 4

let prenoms = ["Pierre", "Nicolas", "Sofia"];
prenoms.forEach((prenom)=> console.log(`bonjour, ${prenom}`));


//Exercice 5
let prixHT = [10, 25, 8, 42, 15];


function nouveauPrix(prixHT){
    let tva = 1.20;

    let prixTTC = prixHT.map(function(prix){
        return prix*tva;
    })

    return prixTTC;
}

let neew = nouveauPrix(prixHT);
console.log(neew);

//Exercice 6
let ages = [12, 25, 17, 32, 15, 19, 8];
let ageMajeures = ages.filter(function(age){
    return age >= 18;
});

let ageMineures = ages.filter(function(age){
    return age <= 18;
});

console.log(ageMajeures);
console.log(ageMineures);


//Exercice 7
let produits = [
    { nom: "Stylo", prix: 2 },
    { nom: "Cahier", prix: 5 },
    { nom: "Sac", prix: 45 },
    { nom: "Regle", prix: 3 }
];

const found = produits.find((produit) => produit.prix > 10);
console.log(found);
const foundd = produits.findIndex((produit) => produit.prix > 10);
console.log(foundd);

//Exercice 8

let notes = [12, 18, 9, 15, 14];
const total = notes.reduce((acc, note) => acc + note,0);
console.log(total);

//Exercice 9/// A REVOIR OU FINIR

let fruitss = ["Pomme", "Banane", "Pomme", "Cerise", "Banane", "Pomme"];

const count = fruitss.reduce((acc,fruit) => acc + fruit);
console.log(count);

//Exercice 10
let nombres = [40, 1, 5, 200, 30];
let prenooms = ["Zoe", "Pierre", "Marie", "Bob"];

function compareNumbers(a, b){
    return a-b;
}
nombres.sort(compareNumbers);
console.log(nombres);
prenooms.sort();
console.log(prenooms);

//Exercice 11

let employes = [
    { nom: "Alice", salaire: 2500, actif: true },
    { nom: "Bob", salaire: 3200, actif: false },
    { nom: "Charlie", salaire: 2800, actif: true },
    { nom: "Diana", salaire: 4000, actif: true }
];

const masseSalariale = employes
    .filter(employe => employe.actif === true)
    .map(employe => employe.salaire)
    .reduce((acc,salaire) => {
        return acc + salaire;
    },0);

console.log(masseSalariale);

//Exercice 12

let saisie = "  Bonjour Le Monde  ";
console.log(saisie.trim())
console.log(saisie.toUpperCase())
console.log(saisie.toLowerCase())

//Exercice 13
let email = "contact@domaine.fr";
console.log(email.includes("@"))
console.log(email.endsWith(".fr"))
console.log(email.startsWith("contact"))

//Exercice 14

const phrase = "JavaScript est un langage de programmation";
const word  = phrase.split(" ");
console.log(word);
console.log(word.join("-"))

//Exercice 15

let texte = "Le chat mange du chat avec un autre chat.";
console.log(texte.replace("chat","chien"))
console.log(texte.replaceAll("chat","chien"))

//Exercice 16

const voiture = {
    marque: "Renault",
    modele: "Clio",
    annee: 2021,
    couleur: "Rouge"
};

console.log(Object.keys(voiture))
console.log(Object.values(voiture))
console.log(Object.entries(voiture))

//Exercice 17

const personne = { nom: "Durand", prenom: "Pierre" };
const contact = { email: "Pierre@mail.com", tel: "0612345678" };


const fusion = Object.assign(personne,contact);
const fusionn= {...personne,...contact };
console.log(fusion);
console.log(fusionn);

//Exercice 18
const utilisateur = {
    id: 42,
    nom: "Dupont",
    prenom: "Jean",
    age: 28,
    ville: "Paris"
};

const {nom, prenom, ville} = utilisateur;
console.log(nom);
const { nom: nomFamille } = utilisateur;
console.log(nomFamille);

const { pays = "France"} = utilisateur;
console.log(pays);

//Exercice 19

const config = {
    theme: "dark",
    langue: "fr",
    notifications: true
};

const chaine =JSON.stringify(config);
const obj = JSON.parse(chaine);
console.log(obj)
obj.langue = "anglais";
console.log(obj.langue);
console.log(config.langue);

//Exercice 20

console.log(Math.round(4.7));
console.log(Math.ceil(4.2));
console.log(Math.floor(4.9));

function aleatoire(min,max){
    return Math.random()*(max-min)+ min;
}

let number = aleatoire(20,30);
console.log(number);

//Exercice 21 //A REFAIRE REVOIR

const etudiants = [
    { nom: "Alice", notes: [12, 15, 18], actif: true },
    { nom: "Bob", notes: [8, 10, 9], actif: false },
    { nom: "Charlie", notes: [14, 16, 20], actif: true },
    { nom: "Diana", notes: [11, 13, 12], actif: true },
    { nom: "Evan", notes: [6, 7, 5], actif: false }
];

const moyenne = etudiants
    .filter(etudiant => etudiant.actif === true)
    .map(etudiant => etudiant.notes)
    

console.log(moyenne);