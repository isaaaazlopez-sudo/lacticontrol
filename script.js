// USUARIOS

const usuarios = [

    {
        usuario:"isabella",
        password:"1234"
    },

    {
        usuario:"angie",
        password:"1111"
    },

    {
        usuario:"danna",
        password:"2222"
    },

    {
        usuario:"carlos",
        password:"3333"
    },

    {
        usuario:"monica",
        password:"4444"
    }

];

// LOGIN

function iniciarSesion(){

    let usuarioIngresado =
    document.getElementById("usuario").value;

    let passwordIngresada =
    document.getElementById("password").value;

    let acceso = false;

    for(let i = 0; i < usuarios.length; i++){

        if(
            usuarioIngresado === usuarios[i].usuario &&
            passwordIngresada === usuarios[i].password
        ){

            acceso = true;

        }

    }

    if(acceso){

        document.getElementById("loginContainer")
        .style.display = "none";

        document.getElementById("app")
        .style.display = "block";

        hablar("hola ganadero, bienvenido a lacticontrol");

    }else{

        alert("Usuario o contraseña incorrectos");

    }

}

// VOZ

function hablar(texto){

    let voz = new SpeechSynthesisUtterance(texto);

    voz.lang = "es-ES";

    speechSynthesis.speak(voz);

}

// BITÁCORA

function guardarBitacora(){

    let fecha =
    document.getElementById("fechaBitacora").value;

    let texto =
    document.getElementById("textoBitacora").value;

    let registro = `

        <div class="registro">

            <strong>${fecha}</strong><br>

            ${texto}

        </div>

    `;

    document.getElementById("listaBitacora")
    .innerHTML += registro;

    guardarLocal();

}

// RECORDATORIOS

function guardarRecordatorio(){

    let texto =
    document.getElementById("textoRecordatorio").value;

    let fecha =
    document.getElementById("fechaRecordatorio").value;

    let recordatorio = `

        <div class="recordatorio">

            🔔 ${texto}<br>

            📅 ${fecha}

        </div>

    `;

    document.getElementById("listaRecordatorios")
    .innerHTML += recordatorio;

    hablar("Nuevo recordatorio agregado");

    guardarLocal();

}

// PRODUCCIÓN

let dias = [];

let litros = [];

const ctx =
document.getElementById("grafico");

const grafico = new Chart(ctx, {

    type:"bar",

    data:{

        labels:dias,

        datasets:[{

            label:"Litros de leche",

            data:litros

        }]

    }

});

function guardarProduccion(){

    let dia =
    document.getElementById("diaProduccion").value;

    let litro = Number(
        document.getElementById("litrosProduccion").value
    );

    dias.push(dia);

    litros.push(litro);

    grafico.update();

    analizarProduccion();

    guardarLocal();

}

function analizarProduccion(){

    if(litros.length >= 2){

        let ultimo =
        litros[litros.length - 1];

        let anterior =
        litros[litros.length - 2];

        if(ultimo < anterior){

            document.getElementById("analisis")
            .innerHTML =
            "⚠️ La producción disminuyó.";

        }else{

            document.getElementById("analisis")
            .innerHTML =
            "📈 La producción aumentó.";

        }

    }

}

// VACAS

function guardarVaca(){

    let nombre =
    document.getElementById("nombreVaca").value;

    let produccion =
    document.getElementById("produccionVaca").value;

    let estado =
    document.getElementById("estadoVaca").value;

    let vaca = `

        <div class="vaca">

            🐄 ${nombre}<br>

            🥛 ${produccion} litros<br>

            ${estado}

        </div>

    `;

    document.getElementById("listaVacas")
    .innerHTML += vaca;

    guardarLocal();

}

// CALENDARIO

function guardarEvento(){

    let evento =
    document.getElementById("eventoCalendario").value;

    let fecha =
    document.getElementById("fechaCalendario").value;

    let calendario = `

        <div class="calendario">

            📅 ${evento}<br>

            ${fecha}

        </div>

    `;

    document.getElementById("listaCalendario")
    .innerHTML += calendario;

    guardarLocal();

}

// GUARDAR DATOS

function guardarLocal(){

    localStorage.setItem(

        "bitacora",

        document.getElementById("listaBitacora")
        .innerHTML

    );

    localStorage.setItem(

        "recordatorios",

        document.getElementById("listaRecordatorios")
        .innerHTML

    );

    localStorage.setItem(

        "vacas",

        document.getElementById("listaVacas")
        .innerHTML

    );

    localStorage.setItem(

        "calendario",

        document.getElementById("listaCalendario")
        .innerHTML

    );

    localStorage.setItem(

        "dias",

        JSON.stringify(dias)

    );

    localStorage.setItem(

        "litros",

        JSON.stringify(litros)

    );

}

// CARGAR DATOS

window.onload = function(){

    document.getElementById("listaBitacora")
    .innerHTML =
    localStorage.getItem("bitacora") || "";

    document.getElementById("listaRecordatorios")
    .innerHTML =
    localStorage.getItem("recordatorios") || "";

    document.getElementById("listaVacas")
    .innerHTML =
    localStorage.getItem("vacas") || "";

    document.getElementById("listaCalendario")
    .innerHTML =
    localStorage.getItem("calendario") || "";

    dias =
    JSON.parse(localStorage.getItem("dias")) || [];

    litros =
    JSON.parse(localStorage.getItem("litros")) || [];

    grafico.data.labels = dias;

    grafico.data.datasets[0].data = litros;

    grafico.update();

}