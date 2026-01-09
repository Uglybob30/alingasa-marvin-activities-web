console.log("Hello pilipins");

var name = "Jerico";
console.log("Surname:", name);

let fname = "Tadeo";
console.log("First Name:", fname);

const finame = "poks";
const lname = "valencia";
console.log("My friend", finame, " ", lname);

const first = 20;
const second = 100;
const sum = first + second;
const minus = first - second;
const times = first * second;
const divide = first / second;
const m = first % second;

console.log("The add is: ", sum);
console.log("The minus is: ", minus);
console.log("The times is: ", times);
console.log("The divide is: ", divide);
console.log("ewan day:", m);

for(let a = 0; a<5; a++){
    console.log("number", a);
}

let counter = 10;
while(counter>0){
    console.log("count: ", counter);
    counter--;
}

const student = ["Jimmy","pogi","Pokpok"];
student.forEach((s) =>{
    console.log("Hello", s);
});
const age = 17;
if(age >= 18){
    console.log("Lakay kan boy!!", age);
}else{
    console.log("ubing ka pay boy!!", age);
}

const ages = [18,17,9,20,50];

ages.forEach((a) =>{

    if(a >= 18){
        console.log("legal:", a)
    }else{
        console.log("minor: ", a);
    }
    
})
