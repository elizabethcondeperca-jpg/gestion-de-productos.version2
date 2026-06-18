/* =========================
   CATEGORÍAS  son globales para facilitar su manejo en modalbostrap y cuando el usuario edite
========================= */
let modalCategoria;
let categoriaEditando = null;

/* =========================
   INICIAR MÓDULO   maneja el modal de bostrap 
========================= */
function iniciarCategorias(){
    modalCategoria =
        new bootstrap.Modal(
            document.getElementById(    
                "modalCategoria"
            )
        );
    document.getElementById(
        "btn-nueva-categoria"
    ).addEventListener(
        "click",
        abrirModalCategoria
    );
    document.getElementById(
        "btn-nueva-categoria-vista"
    ).addEventListener(
        "click",
        abrirModalCategoria
    );
    document.getElementById(
        "formulario-categoria"
    ).addEventListener(
        "submit",
        guardarCategoria
    );
    actualizarCategorias(); /*se actualiza categoria si se guarda*/
}

/* =========================
   OBTENER CATEGORÍAS hace que se obtenga y muestre todas las categorias del usuario que inicio sesion
========================= */
function obtenerCategoriasUsuario(){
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
    return categorias.filter(
        categoria=>
            categoria.usuarioId===
            usuarioActivo.id          
    );
}

/* =========================
   ABRIR MODAL
========================= */
function abrirModalCategoria(){
    categoriaEditando = null;
    document.getElementById(
        "formulario-categoria"
    ).reset();
    document.getElementById(
        "titulo-modal-categoria"
    ).textContent =
        "Nueva Categoría";
    modalCategoria.show();
}

/* =========================
   GUARDAR
========================= */
function guardarCategoria(e){
    e.preventDefault();
    const nombreCategoria =
        document.getElementById(
            "nombre-categoria"
        ).value.trim();
    if(
        nombreCategoria===""
    ){
        return;
    }
    const usuarioActivo =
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
    if(
        categoriaEditando===null
    ){
        categorias.push({
            id:Date.now(),
            usuarioId:usuarioActivo.id,
            nombre:nombreCategoria,
            fechaCreacion:Date.now()
        });
    }
    else{
        const categoria =
            categorias.find(
                categoria=>
                    categoria.id===
                    categoriaEditando
            );
        categoria.nombre =
            nombreCategoria;
    }

    localStorage.setItem(
        "categorias",
        JSON.stringify(
            categorias
        )
    );
    categoriaEditando = null;
    modalCategoria.hide();
    actualizarCategorias();
}

/* =========================
   EDITAR al hacer clic en editar obtiene el id lo busca y asi edita la categoria
========================= */
function editarCategoria(id){
    let categorias =
        JSON.parse(
            localStorage.getItem(
                "categorias"
            )
        ) || [];
    const categoria =
        categorias.find(
            categoria=>
                categoria.id===id
        );
    categoriaEditando = id;
    document.getElementById(
        "nombre-categoria"
    ).value =
        categoria.nombre;
    document.getElementById(
        "titulo-modal-categoria"
    ).textContent =
        "Editar Categoría";
    modalCategoria.show();
}

/* =========================
   ELIMINAR se confirma con el usuario se otiene la categoria a eliminar
   se busca  y se elimina
========================= */
function eliminarCategoria(id){
    if(
        !confirm(
            "¿Eliminar esta categoría?"
        )
    ){
        return;
    }
    let categorias =
        JSON.parse(
            localStorage.getItem(
                "categorias"
            )
        ) || [];
    categorias =
        categorias.filter(
            categoria=>
                categoria.id!==id
        );
    localStorage.setItem(
        "categorias",
        JSON.stringify(
            categorias
        )
    );
    /* =========================
       ELIMINAR PRODUCTOS  
       DE ESA CATEGORÍA
    ========================= */
    let productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    productos =
        productos.filter(
            producto=>
                producto.categoriaId!==id 
        );
    localStorage.setItem(
        "productos",
        JSON.stringify(
            productos
        )
    );
    actualizarCategorias();
}

/* =========================
   CREAR TARJETA
========================= */
function crearTarjetaCategoria(categoria){
    const productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    const cantidadProductos =
        productos.filter(
            producto =>
                producto.categoriaId === categoria.id
        ).length;     /*filtra y cuanta cuantas categorias hay*/
    return `
        <div class="card categoria shadow-sm mb-3">
            <div class="card-body">
                <h5>📂 ${categoria.nombre}</h5>
                <p class="text-secondary">
                    Productos: ${cantidadProductos}
                </p>
                <button
                    class="btn btn-outline-primary btn-sm w-100 mb-2"
                    onclick="verProductos(${categoria.id})">
                    📦 Ver Productos
                </button>
                <div class="d-flex gap-2">
                    <button
                        class="btn btn-outline-warning btn-sm flex-fill"
                        onclick="editarCategoria(${categoria.id})">
                        ✏ Editar
                    </button>
                    <button
                        class="btn btn-outline-danger btn-sm flex-fill"
                        onclick="eliminarCategoria(${categoria.id})">
                        🗑 Eliminar
                    </button>
                </div>
            </div>
        </div>
    `;
}

/* =========================
   DASHBOARD ultimas categorias
   esto obtiene fechas de creacion y muestra las utimas 4 que se desee
========================= */
function mostrarUltimasCategorias(){
    const contenedor =
        document.getElementById(
            "ultimas-categorias"
        );
    if(!contenedor){
        return;
    }
    contenedor.innerHTML = "";
    const categorias =
        obtenerCategoriasUsuario();
    if(categorias.length===0){
        contenedor.innerHTML =
        `
        <p class="text-secondary">Aún no tienes categorías.</p>
        `;
        return;
    }
    categorias
        .sort(
            (a,b)=>
                b.fechaCreacion-a.fechaCreacion
        )
        .slice(0,4) /*hace como un idice y muestra los ultimos 4 */
        .forEach(
            categoria=>{
                contenedor.innerHTML +=
                `
                <div class="card shadow-sm mb-2">
                    <div class="card-body">
                        📂 ${categoria.nombre}
                    </div>
                </div>
                `;
            }
        );
}

/* =========================
   VISTA CATEGORÍAS
========================= */
function mostrarCategorias(){
    const lista =
        document.getElementById(
            "lista-categorias-completa"
        );
    if(!lista){
        return;
    }
    lista.innerHTML = "";
    const categorias =
        obtenerCategoriasUsuario();
    if(categorias.length===0){
        lista.innerHTML =
        `
        <div class="alert alert-light">
            No existen categorías registradas.
        </div>
        `;
        return;
    }
    categorias.forEach(
        categoria=>{
            lista.innerHTML +=
                crearTarjetaCategoria(categoria);
        }
    );
}

/* =========================
   ACTUALIZAR TODO
========================= */
function actualizarCategorias(){
    mostrarCategorias();
    mostrarUltimasCategorias();
    actualizarContadores();
}