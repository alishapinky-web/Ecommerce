document.getElementById("date").innerHTML = new Date().toDateString();

setInterval( () =>{
document.getElementById("time").innerHTML = new Date().toLocaleTimeString();

}
)
