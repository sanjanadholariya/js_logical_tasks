// remove duplicate characters from string

const string = "sanjana";
let temp = ""

for(let ch of string){
     if(!temp.includes(ch)){
        temp+=ch;
     }
}

// or

// here we use Set is a special object which only accept a unique value so it will return with single character value that will remove duplicate characters 
// then we use join because this Set object return in array so we have to use join function to convert it into string
let newString = [...new Set(string)].join("")
console.log(newString)

console.log(temp)