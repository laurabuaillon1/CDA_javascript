// MANIPULATION VARIABLES - EXERCICE 1


const nom = "Jean";
let age = 30;

console.log(nom)
console.log(age)

// MANIPULATION VARIABLES - EXERCICE 2

const a = 10;
const b = 20;
const somme = a + b;

console.log(somme)

const multiplication = a * b;
console.log(multiplication)

//  CONDITIONS SIMPLES - EXERCICE 3

const prompt = 11;
if (prompt > 10){
    console.log('Plus grand que 10');
}else{
    console.log('plus petit ou égal à 10');
}

//  CONDITIONS SIMPLES - EXERCICE 4

const nombre = 10;
if (nombre % 2){
    console.log('nombre impair');
}else{
    console.log('Nombre pair');
}

//  CONDITIONS SIMPLES - EXERCICE 5

const promptt = 19;
if(promptt < 18){
    console.log('Tu es mineur');
}else if(promptt >= 18 && promptt <= 65){
    console.log('tu es adulte');
}else{
    console.log('tu es senior');
}


//  BOUCLES - EXERCICE 6

for (let i=0;i<=10; i ++){
    console.log(i);
}

//  BOUCLES - EXERCICE 7

const number=3;

for(let i=0; i<=10;i++ ){
    let somme= number * i;
    console.log(`${number} x ${i} = ${somme} `)
}

//  BOUCLES - EXERCICE 8 (j'ai pas trouve la solution)


let result = 0;
for(let i=0; i<=100;i++){
    // operation= i+i;
    result= result + i
    console.log(result)
}



//  BOUCLES - EXERCICE 9

let x = Math.random() * 11;

while (x < 10){
    console.log('essaye encore');
    x = Math.floor(Math.random()*11);
}

console.log('bravo, tu as résussi! x =',x)


//  COMBINAISON DES TROIS CONCEPTS - EXERCICE 10


for(let i=0;i<50;i++){
    if(i % 2 === 0){
        console.log(i)
    }
}

//  COMBINAISON DES TROIS CONCEPTS - EXERCICE 11

for(let i=0;i<=10;i++){
    console.log(i);
}

let compteur = 10;
while (compteur >= 0){
    console.log(`Compteur : ${compteur}`);
    compteur--;
}
console.log('c\'est terminé')

//  COMBINAISON DES TROIS CONCEPTS - EXERCICE 12

let nombre1 = 10;
let nombre2 = 20;
let calcul = nombre1 + nombre2;
// console.log(calcul)

if (nombre1 + nombre2){
    console.log(calcul);
}


//  COMBINAISON DES TROIS CONCEPTS - EXERCICE 13

const numbers = [12,45,3,22,34];
let max = numbers[0];

for (let number of numbers ){
    if(number > max){
        max = number;
    }
}
console.log ("le max est", max)

