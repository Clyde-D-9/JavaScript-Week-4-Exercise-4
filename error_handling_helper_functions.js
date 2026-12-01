// TODO: Create a function that validates the input. 

function validateInput(input) {
    if (typeof input !== 'number'){
        return false;
    } else if (input <= 0) {
        return false;
    }
    return true;
}
let answer = validateInput(9);
console.log(answer);

// TODO: Create a function that demonstrates multiple error types



// TODO: Create a collection of helper functions for string manipulation



// TODO: Create helper functions for array operations

