//Position de l'éclair
let lightX= 3;
let lightY= 8;

//Position de Thor
let initialTX= 3;
let initialTY= 6;

let endGame= false;


console.log('Jeu Thor');


while (endGame === false){

    let d = window.prompt("Saisissez une direction");

    if(d === "O"){
        initialTX = initialTX -1;
    }

    else if(d === "E"){
        initialTX = initialTX +1;

    }

    else if(d === "S"){
        initialTY = initialTY +1;
    }

    else if(d === "N"){
        initialTY = initialTY -1;
    }


    if (initialTX > 39 || initialTY > 17){
        console.log('Défaite: vous êtes sorti du plateau')
        endGame = true;
    }

    if (initialTX < 0 || initialTY < 0){
        console.log('Défaite: vous êtes sorti du plateau')
        endGame = true;
    }

    if(initialTX == lightX && initialTY == lightY){
        console.log('Victoire: Vous êtes arrivé à l\'éclair')
        endGame = true;
    }

}