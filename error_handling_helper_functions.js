// TODO: Create a function that validates the input. 

function validateInput(age) {
    if (typeof age !== 'number'){
        return false;
    } else if (age <= 0) {
        return false;
    }
    return true;
}
let answer = validateInput(9);
console.log(answer);

// TODO: Create a function that demonstrates multiple error types

function errorTypes(){
    //Reference Error
    try {
        console.log(mistake);
    } catch(error){
        console.log(error.message);
    }

    //Type Error
    try {
        let age = 25;
        age.toUpperCase();
    } catch (error){
        console.log(error.message);
    }

    //Range Error
    try {
        let number = 9;
        number.toFixed(101);
    } catch (error){
        console.log(error.message);
    }
}
errorTypes()

// TODO: Create a collection of helper functions for string manipulation

function converToUppercase(name){
    name = name.toUpperCase();
    return name;
}
console.log(converToUppercase("clyde"));

function convertToLowercase(game){
    game = game.toLowerCase();
    return game;
}
console.log(convertToLowercase("CYBERPUNK 2077"));

function countCharacters(word){
    word = word.length;
    return word;
}
console.log(countCharacters("Fantastic."))

// TODO: Create helper functions for array operations

function gameList(games){
    games.push("Marvel Rivals");
    return games;
}

let list = ["Cyberpunk 2077", "Valheim", "The Witcher 3: Wild Hunt", "Overwatch"]
console.log(gameList(list));

function bandList(bands){
    bands.pop();
    return bands;
}

let bands = ["Ice Nine Kills", "Motionless in White", "Falling in Reverse", "Slipknot", "Linkin Park"]
console.log(bandList(bands));