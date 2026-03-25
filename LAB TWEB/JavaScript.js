function Okey() {
    let nume = document.getElementById("nume-utilizator").value;
    let prenume = document.getElementById("prenume-utilizator").value;

    if (nume === "" || prenume === "") {
        alert("Nu ai introdus numele si prenumele!");
        return; 
    }
    let mesajComplet = "Salut, " + prenume + " " + nume + "! Aici avem un site informativ despre cum sa mentii o viata sanatoasa , fa un click pe butoanele de mai sus:)";

    let afisaj = document.getElementById("rezultat-salut");
    afisaj.innerText = mesajComplet;
    afisaj.style.color = "black";
    afisaj.style.fontWeight = "bold";
}
function calculeazaIMC() {
   
    let g = document.getElementById("greutate").value;
    let h = document.getElementById("inaltime").value;
    let afisaj = document.getElementById("rezultat-imc");

    if (g === "" || h === "" || h <= 0) {
        alert("Nu ai introdus greutatea si înălțimea!");
        return;
    }

    let imc = g / (h * h);
    imc = imc.toFixed(1);

    let mesaj = "";
    let culoare = "";

    if (imc < 18.5) {
        mesaj = "IMC-ul tău este " + imc + " Subponderal";
        culoare = "#f1c40f";
    } else if (imc >= 18.5 && imc <= 24.9) {
        mesaj = "IMC-ul tău este " + imc + " Greutate normală";
        culoare = "#2ecc71";
    } else if (imc >= 25 && imc <= 29.9) {
        mesaj = "IMC-ul tău este " + imc + " Supraponderal";
        culoare = "#e67e22"; 
    } else {
        mesaj = "IMC-ul tău este " + imc + " Obezitate";
        culoare = "#e74c3c"; 
    }

    afisaj.innerText = mesaj;
    afisaj.style.backgroundColor = culoare;
    afisaj.style.color = "white";
}