/* =========================
   PANEL PRINCIPAL se muestra cuando el inicio de sesion  es exitosa
========================= */

function mostrarPanelPrincipal(){
    const usuarioActivo =
        JSON.parse(
            localStorage.getItem(   /*obtiene al usuario activo */
                "usuarioActivo"
            )
        );

    document.getElementById(
        "contenedor-acceso"     /*oculta la seccion contenedor-acceso */
    ).style.display = "none";

    document.getElementById(
        "panel-principal"              /*muestra el panel principal */
    ).style.display = "block";

    document.getElementById(
        "pie-pagina"                    /*muestra el footer */
    ).style.display = "block";

    document.getElementById(
        "saludo-usuario"                 
    ).textContent =                    /*textContent permite cambiar el saludo */
        "Bienvenido nuevamente, " +
        usuarioActivo.nombrePropietario;

    document.getElementById(
        "nombre-tienda-dashboard"
    ).textContent =
        usuarioActivo.nombreTienda;    /*rellena los campos span de html */

    document.getElementById(
        "tipo-tienda-dashboard"
    ).textContent =
        usuarioActivo.tipoTienda;

    iniciarMenu();
    cargarModoOscuro();
    iniciarCategorias();
    iniciarProductos();
    actualizarDashboard();
}
/* =========================
   ACTUALIZAR DASHBOARD
========================= */
function actualizarDashboard(){
    actualizarContadores();
    mostrarUltimasCategorias();
}
/* =========================
   CONTADORES
========================= */
function actualizarContadores(){
    const usuarioActivo =
        JSON.parse(
            localStorage.getItem(
                "usuarioActivo"
            )
        );

    const categorias =
        JSON.parse(
            localStorage.getItem(
                "categorias"
            )
        ) || [];

    const productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];

    const categoriasUsuario =
        categorias.filter(
            categoria =>
                categoria.usuarioId ===   /*hace que solo se obtenga los categorias de el usuario que inicio sesion */
                usuarioActivo.id
        );

    const productosUsuario =
        productos.filter(
            producto =>
                producto.usuarioId ===
                usuarioActivo.id
        );

    document.getElementById(
        "cantidad-categorias"
    ).textContent =
        categoriasUsuario.length +  /*cuenta cuantas categorias ay */
        " categorías";

    document.getElementById(
        "cantidad-productos"
    ).textContent =
        productosUsuario.length +
        " productos";
}
/* =========================
   TARJETAS DEL DASHBOARD
========================= */

document.getElementById(
    "tarjeta-categorias"
).addEventListener(
    "click",
    ()=>{
        mostrarVista(
            "vista-categorias"   /*al hacer clic en la tarjeta categoria se cambia la a cista categorias */
        );
    }
);

document.getElementById(
    "tarjeta-productos"
).addEventListener(
    "click",
    ()=>{
        mostrarTodosProductos(); /*muestra todos los productos */
    }
);
/* =========================
   CAMBIAR VISTAS  se hace un recorrido que toma todas las vistas y las oculta y solo
   se muestra cuando lo recibe como parametro
========================= */

function mostrarVista(idVista){
    const vistas = [
        "vista-dashboard",
        "vista-categorias",
        "vista-productos",
        "vista-perfil",
        "vista-configuracion"
    ];

    vistas.forEach(                  /*forEach es como un recorrido */
        vista=>{
            document.getElementById(vista).style.display="none"; 
        }
    );

    document.getElementById(idVista).style.display="block" ;  
}