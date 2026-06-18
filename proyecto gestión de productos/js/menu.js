/* =========================
   MENÚ LATERAL
========================= */
function iniciarMenu(){
    const botonMenu =
        document.getElementById(
            "btn-menu"
        );
    const menuLateral =
        document.getElementById(
            "menu-lateral"
        ); 
    const fondoMenu =
        document.getElementById(
            "fondo-menu"
        );
    /* =========================
       ABRIR MENÚ
    ========================= */
    botonMenu.addEventListener(
        "click",
        ()=>{
            menuLateral.classList.add(
                "abierto"
            );
            fondoMenu.classList.add(
                "activo"
            );
        }
    );
    /* =========================
       CERRAR MENÚ
    ========================= */
    fondoMenu.addEventListener(
        "click",
        cerrarMenu
    );
    /* =========================
       OPCIONES DEL MENÚ
    ========================= */
    document.getElementById(
        "menu-inicio"
    ).addEventListener(
        "click",
        ()=>{
            mostrarVista(
                "vista-dashboard"
            );
            cerrarMenu();
        }
    );
    document.getElementById(
        "menu-categorias"
    ).addEventListener(
        "click",
        ()=>{
            mostrarVista(
                "vista-categorias"
            );
            mostrarCategorias();
            cerrarMenu();
        }
    );
    document.getElementById(
        "menu-productos"
    ).addEventListener(
        "click",
        ()=>{
            mostrarVista(
                "vista-productos"
            );
            mostrarTodosProductos();
            cerrarMenu();
        }
    );
    document.getElementById(
        "menu-perfil"
    ).addEventListener(
        "click",
        ()=>{
            mostrarVista(
                "vista-perfil"
            );
            cargarPerfil();
            cerrarMenu();
        }
    );
    document.getElementById(
        "menu-configuracion"
    ).addEventListener(
        "click",
        ()=>{
            mostrarVista(
                "vista-configuracion"
            );
            cerrarMenu();
        }
    );
    document.getElementById(
        "cerrar-sesion"
    ).addEventListener(
        "click",
        cerrarSesion
    );
}

/* =========================
   CERRAR MENÚ
========================= */
function cerrarMenu(){
    document.getElementById(
        "menu-lateral"
    ).classList.remove(
        "abierto"
    );
    document.getElementById(
        "fondo-menu"
    ).classList.remove(
        "activo"
    );
}

/* =========================
   CERRAR SESIÓN
========================= */
function cerrarSesion(){
    if(
        !confirm(
            "¿Desea cerrar sesión?"
        )
    ){
        return;
    }
    localStorage.removeItem(
        "usuarioActivo"
    );
    location.reload();
}
/* =========================
   PERFIL
========================= */
function cargarPerfil(){
    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuarioActivo"
            )
        );
    document.getElementById(
        "perfil-propietario"
    ).textContent =
        usuario.nombrePropietario;
    document.getElementById(
        "perfil-correo"
    ).textContent =
        usuario.correo;
    document.getElementById(
        "perfil-tienda"
    ).textContent =
        usuario.nombreTienda;
    document.getElementById(
        "perfil-tipo"
    ).textContent =
        usuario.tipoTienda;
}
/* =========================
   CONFIGURACIÓN
========================= */
document.getElementById(
    "btn-modo-oscuro"
).addEventListener(
    "click",
    cambiarModoOscuro
);
document.getElementById(
    "btn-limpiar-datos"
).addEventListener(
    "click",
    limpiarDatos
);

function cambiarModoOscuro(){
    document.body.classList.toggle(
        "modo-oscuro"
    );
    localStorage.setItem(
        "modoOscuro",
        document.body.classList.contains(
            "modo-oscuro"
        )
    );
}

function cargarModoOscuro(){
    const modo =
        localStorage.getItem(
            "modoOscuro"
        );
    if(
        modo==="true"
    ){
        document.body.classList.add(
            "modo-oscuro"
        );
    }
}
function limpiarDatos(){
    if(
        !confirm(
            "¿Eliminar todas las categorías y productos?"
        )
    ){
        return;
    }
    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuarioActivo"
            )
        );
    let categorias =
        JSON.parse(
            localStorage.getItem(
                "categorias"
            )
        ) || [];
    categorias =
        categorias.filter(
            categoria=>
                categoria.usuarioId!==usuario.id
        );
    localStorage.setItem(
        "categorias",
        JSON.stringify(
            categorias
        )
    );

    let productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    productos =
        productos.filter(
            producto=>
                producto.usuarioId!==usuario.id
        );
    localStorage.setItem(
        "productos",
        JSON.stringify(
            productos
        )
    );
    actualizarDashboard();
    mostrarCategorias();
    mostrarProductos();
    alert(
        "Datos eliminados correctamente."
    );
}