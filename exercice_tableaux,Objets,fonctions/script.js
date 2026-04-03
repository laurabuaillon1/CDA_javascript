// Tableau - exercice 1

let couleurs = ["rouge", "vert", "bleu"];
couleurs.push("jaune");
couleurs.shift("rouge");

for (let couleur of couleurs) {
  console.log(couleur);
}

console.log(couleurs);

// Tableau - exercice 2

let nombres = [2, 7, 10, 23, 42];
nombres.includes(10);

if (nombres) {
  console.log("10 est présent dans le tableau");
} else {
  console.log("10 n'est pas présent");
}
console.log(nombres);

//Tableau - exercice 3

const ages = [12, 17, 22, 10, 34, 16].filter(assezGrand);

function assezGrand(valeur) {
  return valeur >= 18;
}

console.log(ages);

//Tableau - exercice 4

const jours = ["lundi", "mardi", "mercredi"];
const joursInverse = [];

for (let i = jours.length - 1; i >= 0; i--) {
  joursInverse.push(jours[i]);
}

console.log(jours);
console.log(joursInverse);

//Tableau - exercice 5

const notes = [15, 12, 17, 10, 8];
let somme = 0;

for (let i = 0; i <= notes.length - 1; i++) {
  somme = somme + notes[i];
}

console.log(somme);

//Objet - exercice 6

const livre = {
  titre: "Le petit prince",
  auteur: "Antoine de saint-éxupéry",
  pages: 96,
};
livre.pages = 100;
livre["langue"] = "français";

console.log(livre);
console.log(livre.titre);
console.log(livre.auteur);
console.log(livre.pages);
console.log(livre.langue);

//Objet - exercice 7

const personne = {
  nom: "Alice",
  age: 25,
  ville: "Paris",
};

for (let nom in personne) {
  console.log(nom + ":" + personne[nom]);
}

//Objet - exercice 8

const etudiants = [
  {
    nom: "Bastien",
    age: 27,
    note: 20,
  },
  {
    nom: "Chloé",
    age: 25,
    note: 19,
  },
  {
    nom: "Laura",
    age: 29,
    note: 18,
  },
];

for (let etudiant of etudiants) {
  console.log(etudiant.nom);
  console.log(etudiant.note);
}

//Function - exercice 9
function bonjour(nom) {
  console.log(`bonjour ${nom}`);
}

bonjour("Laura");

//Function - exercice 10
function carre(nombre) {
  return nombre * nombre;
}

let resultat = carre(5);
console.log(resultat);

//Function - exercice 11

function sommeTableau(tableau) {
  let somme = 0;

  for (let i = 0; i <= tableau.length - 1; i++) {
    somme = somme + tableau[i];
  }
  return somme;
}

let result = sommeTableau([2, 4, 6, 8]);
console.log(result);

//Function - exercice 12

function estAdulte(tableau) {
  for (let i = 0; i <= tableau.length - 1; i++) {
    if (tableau[i] >= 18) {
      console.log("adulte");
    } else {
      console.log("mineur");
    }
  }
  return tableau;
}

let resulta = estAdulte([12, 21, 16]);
console.log(resulta);

//Function - exercice 13

function filterAdultes(tableau) {
    let adultes=[]
  for (let i = 0; i <= tableau.length - 1; i++) {
    if (tableau[i] >= 18) {
        adultes.push(tableau[i]);
      console.log("adulte");
    } else {
      console.log("mineur");
    }
  }
  return adultes;
}

let resultt = filterAdultes([12, 17, 22, 10, 34, 16]);
console.log(resultt);

//Function - exercice 14

const etudiantss = [
    {
        nom: "Chloé",
        note:19
    },{
        nom: "laura",
        note:20
    },{
        nom: "stéphanie",
        note:18
    }
]

function trouverMeilleurEtudiant(etudiantss){
    let meilleurEtudiant=null;
    let meilleurNote = 0;

    for(let i=0;i <= etudiantss.length -1; i++){
        if(etudiantss[i].note >= meilleurNote){
            
            meilleurNote = etudiantss[i].note;
            meilleurEtudiant = etudiantss[i];
            
        }
    }
    return meilleurEtudiant;
}

let note= trouverMeilleurEtudiant(etudiantss);
console.log(note);


//Function - exercice 15
const mots = ["chat", "éléphant","oiseau"];

function motLePlusLong(mots){
    let motsLong = 0;
    let meilleurMot="";

    for(let i = 0;i <=mots.length-1;i++){
        if (mots[i].length >= motsLong){
            motsLong = mots[i].length;
            meilleurMot = mots[i];
        }
        
    }

    return meilleurMot;
}

let mot = motLePlusLong(mots);
console.log(mot);