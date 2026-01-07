let wiek = prompt("Ile masz lat?")

if(Number(wiek)<18){
	window.location = "https://www.google.com"
}

function funkcja() {
	if (window.innerWidth<800){
		alert("Używasz wersji mobilnej lub małego okna")
	}
}

function okno() {
	window.open("","","width=400,height=400")
}

window.setInterval(function () {
    console.log("Aktualna wysokość okna: " + window.innerHeight + "px");
}, 10000);