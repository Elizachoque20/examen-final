// IR AL INICIO

function inicio() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// IR A LAS IDEAS

function irIdeas() {

    document.getElementById("ideas").scrollIntoView({
        behavior: "smooth"
    });

}


// ABRIR VENTANAS

function abrirLogin() {

    cerrarVentanas();

    document.getElementById("login").style.display = "flex";

}


function abrirRegistro() {

    cerrarVentanas();

    document.getElementById("registro").style.display = "flex";

}


// CERRAR VENTANAS

function cerrarVentanas() {

    document.querySelectorAll(".modal").forEach(function(modal) {

        modal.style.display = "none";

    });

}


// BUSCAR IMAGENES

function buscarImagenes() {

    let texto = document.getElementById("buscar").value
        .trim()
        .toLowerCase();

    let tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(function(tarjeta) {

        let contenido = tarjeta.innerText.toLowerCase();

        if (contenido.includes(texto)) {

            tarjeta.style.display = "block";

        } else {

            tarjeta.style.display = "none";

        }

    });

}


// LIMPIAR BUSQUEDA

function limpiarBusqueda() {

    document.getElementById("buscar").value = "";

    document.querySelectorAll(".tarjeta").forEach(function(tarjeta) {

        tarjeta.style.display = "block";

    });

}


// REGISTRO

const usuariosDemo = [];

document.getElementById("formRegistro").addEventListener("submit", function(event) {

    event.preventDefault();

    const correo = this.querySelector('input[type="email"]').value.trim().toLowerCase();
    const contrasena = this.querySelector('input[type="password"]').value;

    if (usuariosDemo.some(function(usuario) {
        return usuario.correo === correo;
    })) {
        alert("Ese correo ya tiene una cuenta de demostración.");
        return;
    }

    usuariosDemo.push({ correo: correo, contrasena: contrasena });

    alert("¡Cuenta de demostración creada! Ya puedes iniciar sesión en esta página.");
    cerrarVentanas();
    this.reset();

});


// INICIAR SESION

document.getElementById("formLogin").addEventListener("submit", function(event) {

    event.preventDefault();

    const correo = this.querySelector('input[type="email"]').value.trim().toLowerCase();
    const contrasena = this.querySelector('input[type="password"]').value;
    const usuario = usuariosDemo.find(function(usuario) {
        return usuario.correo === correo && usuario.contrasena === contrasena;
    });

    if (!usuario) {
        alert("Correo o contraseña incorrectos. Regístrate primero para probarlo.");
        return;
    }

    alert("¡Inicio de sesión de demostración correcto!");
    cerrarVentanas();
    this.reset();

});


// FACEBOOK Y GOOGLE

function demostracion(red) {

    alert("Esta es una demostración del acceso con " + red +
        ". No se conectará a una cuenta real.");

}


// ABRIR IMAGENES GRANDES

document.querySelectorAll(".tarjeta img").forEach(function(imagen) {

    imagen.addEventListener("click", function() {

        document.getElementById("imagenGrande").src = this.src;

        document.getElementById("tituloGrande").innerText =
            this.alt;

        document.getElementById("visor").style.display = "flex";

    });

});


// AGREGAR NUEVAS IMAGENES

document.getElementById("formCrear").addEventListener("submit", function(event) {

    event.preventDefault();

    let titulo = document.getElementById("tituloImagen").value.trim();

    let url = document.getElementById("urlImagen").value.trim();

    let imagen = document.createElement("div");

    imagen.className = "tarjeta";

    let foto = document.createElement("img");

    foto.src = url;
    foto.alt = titulo;

    foto.onerror = function() {

        alert("No se pudo cargar la imagen. Comprueba su dirección.");

        imagen.remove();

    };

    let texto = document.createElement("p");

    texto.textContent = titulo;

    imagen.appendChild(foto);
    imagen.appendChild(texto);

    document.getElementById("galeria").prepend(imagen);

    foto.addEventListener("click", function() {

        document.getElementById("imagenGrande").src = foto.src;

        document.getElementById("tituloGrande").innerText = titulo;

        document.getElementById("visor").style.display = "flex";

    });

    alert("¡Imagen agregada!");

    cerrarVentanas();

    this.reset();

});


// CREAR: abrir formulario de imagen

function abrirCrear() {

    cerrarVentanas();

    document.getElementById("crear").style.display = "flex";

}


// AYUDA

function mostrarAyuda(event) {

    event.preventDefault();

    alert("Pinterest permite descubrir, guardar y compartir ideas.");

}


// CERRAR AL HACER CLIC FUERA DE LA VENTANA

document.querySelectorAll(".modal").forEach(function(modal) {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {

            cerrarVentanas();

        }

    });

});


// CERRAR CON ESCAPE

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        cerrarVentanas();

    }
});   