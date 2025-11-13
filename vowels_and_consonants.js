// count vowels and consonants in string

const vowels = ['a', 'e' , 'i' , 'o' , 'u'];
var countVowels = 0;
var countConsonants = 0;
const string = "sanjana dholariya".split("");


string.map(val => {
    if(vowels.includes(val)){
        countVowels++;
    }else{
        countConsonants++
    }
})

console.log(`Here in ${string.join("")} total ${countVowels} vowels and ${countConsonants} consonants`)