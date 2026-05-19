let V1 = 0;
let V2 = 0;
let V3 = 0;

let I1 = 0;
let I2 = 0;
let I3 = 0;

let P1 = 0;
let P2 = 0;
let P3 = 0;

let RT=0;
let IT=0;
let VT=0;
let PT=0;

let F1 = 0;
let F2 = 0;

const calcular = () => {
    R1 = Number (document.getElementById("R1").value)
    I1 = Number (document.getElementById("I1").value)

    R2 = Number (document.getElementById("R2").value)
    I2 = Number (document.getElementById("I2").value)

    R3 = Number (document.getElementById("R3").value)
    I3 = Number (document.getElementById("I3").value)

// Calcular Voltajes

V1 = R1 * I1
V2 = R2 * I2
V3 = R3 * I3

// Calcular Potencias  

P1 = V1 * I1
P2 = V2 * I2
P3 = V3 * I3

// Corriente Total
IT = I1 + I2 + I3

// Voltaje Tota
VT = V1 + V2 + V3

// Resistencia Total
RT = R1 + R2 + R3

// Potencia Total 
PT = P1 + P2 + P3

// Pruebas
F1 = V1 + V2 + V3
F2 = P1 + P2 + P3
    mostrar()

}




const mostrar = () => {

    document.getElementById("Resultado").innerHTML = `
    <table>
        <thead>
            <tr>
                <th>ELEMENTO</th>
                <th>RESISTENCIA</th>
                <th>VOLTAJE</th>
                <th>CORRIENTE</th>
                <th>POTENCIA</th>
                <th>PRUEBA</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>R1</td>
                <td>${R1}</td>
                <td>${V1}</td>
                <td>${I1}</td>
                <td>${P1}</td>
                <td>${F1}</td>    
            </tr>
        </tbody>
         <tbody>
            <tr>
                <td>R2</td>
                <td>${R2}</td>
                <td>${V2}</td>
                <td>${I2}</td>
                <td>${P2}</td>
                <td>${F2}</td>  
            </tr>
        </tbody>
 <tbody>
            <tr>
                <td>R3</td>
                <td>${R3}</td>
                <td>${V3}</td>   
                <td>${I3}</td>
                <td>${P3}</td>
            </tr>
        </tbody>
 <tbody>
            <tr>
                <td>FUENTE</td>
                <td>${RT}</td>
                <td>${VT}</td>
                <td>${IT}</td>
                <td>${PT}</td>
            </tr>
        </tbody>
    </table>
    `
}

