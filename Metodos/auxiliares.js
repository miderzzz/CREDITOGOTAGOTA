
function calcularCuota(prestamo, meses, interes) { 
    let i = interes/100
    let aux = Math.pow(1+i,meses)
    let cuota = parseFloat(prestamo*((aux + 1)/(aux-1))).toFixed(0)
    return cuota

}

function listarDatos(info){
    console.log(info)
    let datos = "Los clientes procesados fueron: \n"
    
    info.forEach(elemento =>  {datos += "Nombre: " + elemento.nombre + ", Prestamo: " + elemento.prestamo + 
    ", Meses: " + elemento.meses + ", Interes: " + elemento.interes + ", Cuota: " + elemento.cuota + "\n"

    
 } 
    
)
return datos
;

}
export {calcularCuota}  
export {listarDatos}