// palindrome string , number and array

const string = "nayan";
const array = [1,1,3]
const number = 111;

const reverseString = string.split("").reverse().join("");
if(string === reverseString){
    console.log(`${string} is palindrome`)
}
else{
    console.log(`${string} is not palindrome`)
}

const reverseArray = [...array].reverse();

// use json.stringify because array both are object so is there are both object same to same but there is compiler alway says that each and every object are different from each other so convert it into string first
if(JSON.stringify(array) == JSON.stringify(reverseArray)){
    console.log(`${array} is palindrome`)
}else{
    console.log(`${array} is not palindrome`)
}

const reverseNumber = number.toString().split("").reverse().join("")

// here using tostring while reverse number then reverseNumber gonna string so while comparing in if condition we should convert number into string using JSON.Stringify(number) then compare it with reverse Number 
if(JSON.stringify(number) === reverseNumber){
    console.log(`${number} is palindrome`)
}else{
    console.log(`${number} is not palindrome`)
}