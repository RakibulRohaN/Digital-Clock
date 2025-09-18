    document.addEventListener("DOMContentLoaded", () => {
      const dateDiv = document.getElementById("date-div");

      const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
      const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    

function updateAll(){
let now = new Date();

let monthName =months[ now.getMonth()];
monthName = monthName.toString().padStart(2,0);
let dayName =days[ now.getDay()];
dayName = dayName.toString().padStart(2,0);
let year = now.getFullYear().toString().padStart(2,0);


let hour = now.getHours();
let  meridiem  =hour >= 12? "PM" :"AM";
hour = hour % 12 || 12;
hour = hour.toString().padStart(2,0);


let minutes = now.getMinutes().toString().padStart(2,0);
let second = now.getSeconds().toString().padStart(2,0);



let setDate = `${monthName}/${dayName}/${year}`;
let setClock = `${hour}:${minutes}:${second} ${ meridiem }`;

document.getElementById("date-div").innerText = setDate;
document.getElementById("clock-div").innerText = setClock;
}
updateAll()
setInterval(updateAll, 1000) 
   } )
