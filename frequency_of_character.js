// count frequency of each character of string

const string = "sanjana".split("")
let temp   = [];

string.map((val) => {
    if(temp.includes(val)){
        return 0;
    }
    else{
        let count = 0;

        temp.push(val);
        string.map(element=>{
            if(val == element){
                count++;
            }
        })
        console.log(val ," :- " , count)
    }
    
})
