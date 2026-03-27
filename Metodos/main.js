
import { calcularCuota } from "./auxiliares.js";
import { listarDatos } from "./auxiliares.js";
const btnCalcular = document.getElementById("calcular")
const btnverhistorial = document.getElementById("recordar")
const taSalida = document.getElementById("resultadoPrestamo")


btnCalcular.addEventListener("click", ingresarCalculo)
btnverhistorial.addEventListener("click", recordar)
let historial = []

function ingresarCalculo() {

    let nombre = document.getElementById("elNombre").value;
    let prestamo = parseInt(document.getElementById("elPrestamo").value);
    let meses = parseInt(document.getElementById("losMeses").value);
    let interes = parseFloat(document.getElementById("losInteres").value);
    console.log(nombre, prestamo, meses, interes)
    let cuota = calcularCuota(prestamo, interes, meses)
    taSalida.value = nombre + " -- " + calcularCuota(prestamo, meses, interes) + prestamo + " -- " + meses + " -- " + interes + "%";
    historial.push({ nombre, prestamo, meses, interes, cuota });

    if (nombre.trim() === " " || isNaN(prestamo) || isNaN(meses) || isNaN(interes))
        taSalida.value = "Ingresa un valor bro"
}




/*
if (nombre.trim()=== " " || isNaN(prestamo) || isNaN(meses) || isNaN(interes) )
    taSalida.value = "Ingresa un valor bro"}
;



function ingresarCalculo(){

    let nombre = document.getElementById("elNombre").value;
    let prestamo = parseInt (document.getElementById("elPrestamo").value);
    let meses = parseInt (document.getElementById("losMeses").value);
    let interes = parseFloat (document.getElementById("losInteres").value);
    console.log(nombre,prestamo,meses,interes)
    let cuota = calcularCuota(prestamo, interes, meses)
    taSalida.value = nombre + " -- " + calcularCuota(prestamo, meses, interes) + prestamo + " -- " + meses + " -- " + interes + "%";
    historial.push({nombre, prestamo, meses, interes, cuota})





if (nombre.trim()=== " " || isNaN(prestamo) || isNaN(meses) || isNaN(interes) )
    taSalida.value = "Ingresa un valor bro"}
;*/











function recordar() {
    taSalida.value = listarDatos(historial)
}

