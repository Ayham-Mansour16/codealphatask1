function calculateAge(){

let day = document.getElementById("day").value;
let month = document.getElementById("month").value - 1;
let year = document.getElementById("year").value;

let birthDate = new Date(year,month,day);
let today = new Date();

let years = today.getFullYear() - birthDate.getFullYear();
let months = today.getMonth() - birthDate.getMonth();
let days = today.getDate() - birthDate.getDate();

if(days < 0){
months--;
days += 30;
}

if(months < 0){
years--;
months += 12;
}

document.getElementById("ageResult").innerText =
"Age: " + years + " years, " + months + " months, " + days + " days";

let nextBirthday = new Date(today.getFullYear(),month,day);

if(today > nextBirthday){
nextBirthday.setFullYear(today.getFullYear()+1);
}

let diff = nextBirthday - today;

let monthsLeft = Math.floor(diff / (1000*60*60*24*30));

document.getElementById("nextAge").innerText =
monthsLeft + " months left until you turn " + (years+1);

}