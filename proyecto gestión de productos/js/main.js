/* =========================
   INICIO DE LA APLICACIÓN indica que al cargar ejecute la funcion iniciarAplicacion()
========================= */
window.addEventListener(
    "load",
    iniciarAplicacion
);

/* =========================
   INICIAR    las funciones 1ro verefica el estado de cargarModoOscuro si esta activo o no,
   despues ve si la sesion esta activa aun o no.
========================= */
function iniciarAplicacion(){
    cargarModoOscuro();
    comprobarSesion();    
}

/* =========================
   COMPROBAR SESIÓN
========================= */
function comprobarSesion(){
    const usuarioActivo =               /*obtiene al usuario que quedo guardado*/
        JSON.parse(
            localStorage.getItem(
              "usuarioActivo"
            )
        );

    const horaSesion =
        Number(
            localStorage.getItem(         /*obtiene la hora que se inicio sesion del  usuario */
                "horaSesion"
            )
        );
    if(
        !usuarioActivo ||
        !horaSesion               /*if que dice si no ay usuario activo ni hora de sesion o falta alguno para todo y vuelve al login*/
    ){
        return;
    }

    const ahora =
        Date.now();   /*devulve la hora exacta en un numero gigante( milisegundos desde 1-01-1970)*/

    const tiempoMaximo =
        30 * 60 * 1000;      /*calculo para la sesion activa minitos * segundos * milisegundos= los minutos*/
    if(
        ahora - horaSesion >      /*restala hora actual - hora de ingreso y ve si es mayor al tiempo permitido */
        tiempoMaximo
    ){
        localStorage.removeItem(      /*si es asi elimina usuarioActivo y la hora de inicio y vuelve al login*/
            "usuarioActivo"
        );
        localStorage.removeItem(
            "horaSesion"
        );
        return;
    }
    mostrarPanelPrincipal();          
}