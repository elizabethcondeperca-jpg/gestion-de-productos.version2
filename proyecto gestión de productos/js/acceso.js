/* =========================
   PANTALLA DE CARGA
   al cargar se ejecuta la animacion el tiempo es por milisegundos
========================= */   
window.addEventListener("load", () => {
    const pantallaCarga =
        document.getElementById("pantalla-carga");
    setTimeout(() => {
        pantallaCarga.classList.add(
            "ocultar-carga"
        );
        setTimeout(() => {
            pantallaCarga.style.display =
                "none";
        }, 1000);
    }, 2500);
});

/* =========================
   FORMULARIOS DE ACCESO  se obtiene los iguientes elementos para simplificar
========================= */

const btnIniciarSesion =
    document.getElementById("btn-iniciar-sesion");

const btnRegistrarse =
    document.getElementById("btn-registrarse");

const opcionesAcceso =
    document.getElementById("opciones-acceso");

const contenedorFormulario =
    document.getElementById("contenedor-formulario");

btnIniciarSesion.addEventListener(
    "click",
    mostrarFormularioInicioSesion
);
/*al hacer clic en boton registrarse muestre el formuklario */

btnRegistrarse.addEventListener("click", () => { 
    opcionesAcceso.classList.add(
        "ocultar-opciones"
    );
    contenedorFormulario.classList.add(
        "mostrar-formulario"
    );
    contenedorFormulario.innerHTML = `
        <form id="formulario-registro">
            <div class="mb-3">
                <label class="form-label">Nombre del Propietario</label>
                <input type="text" id="nombre-propietario" class="form-control" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Correo Electrónico</label>
                <input type="email" id="correo-registro" class="form-control" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Contraseña </label>
                <input type="password" id="contrasena-registro" class="form-control" required>
            </div>
            <div class="mb-3">
                <label class="form-label"> Confirmar Contraseña </label>
                <input type="password" id="confirmar-contrasena" class="form-control" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Nombre de Tienda:</label>
                <input type="text" id="nombre-tienda" class="form-control" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Tipo de Tienda</label>
                <select class="form-select" id="tipo-tienda" required>
                    <option value="">Seleccione una categoría</option>

                    <option value="Ropa">Ropa</option>
                    <option value="Tecnologias">Tecnología</option>
                    <option value="Deportes">Deportes</option>
                    <option value="Libreria">Librería</option>
                    <option value="Jugueteria">Juguetería</option>
                    <option value="Minimarket">Minimarket</option>
                    <option value="Mascotas">Mascotas</option>
                    <option value="Otro">Otro</option>

                </select>
            </div>
            <button type="submit" class="btn btn-dark w-100">Crear Cuenta</button>

            <button type="button" class="btn btn-outline-secondary w-100 btn-volver">Volver</button>
        </form>
    `;
    activarBotonVolver();
    activarFormularioRegistro();
});

function activarBotonVolver(){
    const btnVolver =
        document.querySelector(".btn-volver");
    btnVolver.addEventListener("click", () => {
        contenedorFormulario.innerHTML = "";
        contenedorFormulario.classList.remove(
            "mostrar-formulario"
        );

        opcionesAcceso.classList.remove(
            "ocultar-opciones"
        );
    });
}
function activarFormularioRegistro(){
    const formularioRegistro =
        document.getElementById(
            "formulario-registro"
        );
    formularioRegistro.addEventListener(
        "submit",              /*summit recibe mensajes o se envia un mensaje */
        (e) => {
            e.preventDefault();       /*al recibir un evento previene que se pierda todo al recargar*/
            const nombrePropietario =
                document.getElementById(
                    "nombre-propietario"
                ).value;
            const correo =
                document.getElementById(
                    "correo-registro"
                ).value;
            const contrasena =
                document.getElementById(
                    "contrasena-registro"
                ).value;
            const confirmarContrasena =
                document.getElementById(
                    "confirmar-contrasena"
                ).value;
            const nombreTienda =
                document.getElementById(
                    "nombre-tienda"
                ).value;
            const tipoTienda =
                document.getElementById(
                    "tipo-tienda"
                ).value;

            if(
                contrasena !== confirmarContrasena    /*if para verificar la contraseña */
            ){
                alert("Las contraseñas no coinciden");
                return;
            }

            if(
                tipoTienda === ""
            ){
                alert("Seleccione un tipo de tienda");  /*if que obliga a seleccionar tipo de tienda */
                return;
            }

            let usuarios =
                JSON.parse(
                    localStorage.getItem(
                        "usuarios"
                    )
                ) || [];      /*lee los usuarios guardados si no hay usa un arreglo vacia */
            const correoExiste =
                usuarios.some(
                    usuario =>          /*some busca en este caso se uso para buscar si ya se habia creado cuenta con ese correo */
                        usuario.correo === correo
                );
            if(
                correoExiste
            ){
                alert("Ese correo ya está registrado.");
                return;
            }

            const usuario = {
                id: Date.now(),/*es un numero grande que muestra en milisegundo el tiempo exacto lo uso como id*/
                nombrePropietario,
                correo,
                contrasena,
                nombreTienda,
                tipoTienda
            };

            usuarios.push(          /*se inserta al final */
                usuario
            );
            localStorage.setItem(
                "usuarios",
                JSON.stringify(
                    usuarios
                )
            );
            console.log(
                usuarios
            );
            alert(
                "Cuenta creada correctamente."  
            );
            mostrarFormularioInicioSesion();
        }
    );
}

function mostrarFormularioInicioSesion(){
    opcionesAcceso.classList.add(
        "ocultar-opciones"
    );
    contenedorFormulario.classList.add(
        "mostrar-formulario"
    );
    contenedorFormulario.innerHTML = `
        <form id="formulario-inicio-sesion">
            <div class="mb-3">
                <label class="form-label">Correo Electrónico</label>
                <input type="email" id="correo-inicio" class="form-control" required>
            </div>
            <div class="mb-3">
                <label class="form-label">Contraseña</label>
                <input type="password" id="contrasena-inicio" class="form-control" required>
            </div>

            <button type="submit" class="btn btn-dark w-100">Ingresar</button>
            <button type="button" class="btn btn-outline-secondary w-100 btn-volver">Volver</button>
        </form>
    `;
    activarBotonVolver();
    activarFormularioInicioSesion();
}
function activarFormularioInicioSesion(){
    const formularioInicioSesion =
        document.getElementById(
            "formulario-inicio-sesion"
        );
    formularioInicioSesion.addEventListener(
        "submit",
        (e)=>{
            e.preventDefault();
            const correo =
                document.getElementById(
                    "correo-inicio"
                ).value;
            const contrasena =
                document.getElementById(
                    "contrasena-inicio"
                ).value;
            const usuarios =
                JSON.parse(
                    localStorage.getItem(
                        "usuarios"
                    )
                ) || [];
            const usuarioEncontrado =
                usuarios.find(
                    usuario =>
                        usuario.correo === correo
                );
            if(
                !usuarioEncontrado
            ){
                alert("El correo no está registrado.");
                return;
            }
            if(
                usuarioEncontrado.contrasena !== contrasena
            ){
                alert("Contraseña incorrecta.");
                return;
            }
            localStorage.setItem(
                "usuarioActivo",
                JSON.stringify(
                    usuarioEncontrado
                )
            );
            localStorage.setItem(
                "horaSesion",
                Date.now()
            );
            mostrarPanelPrincipal();
        }
    );  
}
