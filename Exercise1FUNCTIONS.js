function multiply(a, b, c) {
    if (a === b || b === c || a === c) {
        return "error, can't have the same numbers"
    }

    return a * b * c
}

console.log(multiply(5,4,6))

function convertToSeconds(a) {

    return a * 60
}

console.log(convertToSeconds(1))

function farenheitToCelcius(t) {

    return (t - 32) * 5/9
}

console.log(farenheitToCelcius(5))


function stringrev(string) {
   return string.split('').reverse().join('');
}

console.log(stringrev("Kamvalethu"));

function vowelcount(text){
    
    vowels = ["a", "e", "i", "o", "u"]

    foundvowels = []

    text = text.toString().toLowerCase()

    for (let char of text) {
        if (vowels.includes(char)) {
            foundvowels.push(char)
        }
    }

    return foundvowels.length;
    
}

console.log(vowelcount("Kamvalethu"))


function isPrime(n) {

    if (n <= 1) return false

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;

}

const numbersToTest = [1, 2, 5, 10];

    numbersToTest.forEach(n => {
        console.log(`${n} is ${isPrime(n)}`)

})