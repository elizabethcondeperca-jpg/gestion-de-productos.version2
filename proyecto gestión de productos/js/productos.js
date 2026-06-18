/* =========================
   PRODUCTOS
========================= */
let modalProducto;
let productoEditando = null;
let categoriaActual = null;
/* =========================
   INICIAR MÓDULO
========================= */
function iniciarProductos(){
    modalProducto =
        new bootstrap.Modal(
            document.getElementById(
                "modalProducto"
            )
        );
    document.getElementById(
        "btn-nuevo-producto"
    ).addEventListener(
        "click",
        abrirModalProducto
    );
    document.getElementById(
        "formulario-producto"
    ).addEventListener(
        "submit",
        guardarProducto
    );
    const buscador =
        document.getElementById(
            "buscar-producto"
        );
    if(buscador){
        buscador.addEventListener(
            "keyup",
            buscarProductos
        );
    }
}

/* =========================
   ABRIR MODAL
========================= */
function abrirModalProducto(){
    productoEditando = null;
    document.getElementById(
        "titulo-modal-producto"
    ).textContent =
        "Nuevo Producto";
    document.getElementById(
        "formulario-producto"
    ).reset();
    cargarCategoriasSelect();
    modalProducto.show();
}

/* =========================
   CARGAR SELECT
========================= */
function cargarCategoriasSelect(){
    const select =
        document.getElementById(
            "categoria-producto"
        );
    select.innerHTML = "";
    const categorias =
        obtenerCategoriasUsuario();
    categorias.forEach(
        categoria=>{
            select.innerHTML +=
            `
            <option
                value="${categoria.id}">
                ${categoria.nombre}
            </option>
            `;
        }
    );
}

/* =========================
   GUARDAR PRODUCTO
========================= */
function guardarProducto(e){
    e.preventDefault();
    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuarioActivo"
            )
        );
    let productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    const categoriaSeleccionada =
    document.getElementById(
        "categoria-producto"
    );
    const producto = {
        id:
            productoEditando ??
            (productos.length + 1),
        usuarioId:
            usuario.id,
        categoriaId:
            Number(
                categoriaSeleccionada.value
            ),
        categorias:[
            categoriaSeleccionada.options[
                categoriaSeleccionada.selectedIndex
            ].text
        ],
        nombre:
            document.getElementById(
                "nombre-producto"
            ).value.trim(),
        descripcion:
            document.getElementById(
                "descripcion-producto"
            ).value.trim(),
        precio:
            Number(
                document.getElementById(
                    "precio-producto"
                ).value
            ),
        stock:
            Number(
                document.getElementById(
                    "stock-producto"
                ).value
            ),
        activo:
            document.getElementById(
                "activo-producto"
            ).value === "true",
        fechaIngreso:
            document.getElementById(
                "fecha-ingreso"
            ).value ||

            new Date()
                .toISOString()    /*si fecha esta vacia obtiene la fecha actual(new Date) da fecha y hora*/
                .split("T")[0],  /*y toiSOString convierte esa fecha en fecha estandar la T es un separador de fecha y hora split lo separa por comas "palabras ,separadas"y el 0 toma el primero osea solo la fecha*/
        proveedor:{
            id:100 + productos.length + 1,
            nombre:
                document.getElementById(
                    "proveedor-nombre"
                ).value.trim()
        }
    };
    if(
        productoEditando===null
    ){
        productos.push(
            producto
        );
    }
    else{
        const indice =
            productos.findIndex(
                p=>p.id===
                productoEditando
            );
        productos[indice] =
            producto;
    }
    localStorage.setItem(
        "productos",
        JSON.stringify(
            productos
        )
    );
    modalProducto.hide();
    mostrarProductos();
    actualizarCategorias();
    actualizarDashboard();
}

/* =========================
   VER PRODUCTOS
========================= */
function verProductos(id){
    categoriaActual = id;
    mostrarVista(
        "vista-productos"
    );
    const categorias =
        obtenerCategoriasUsuario();
    const categoria =
        categorias.find(
            categoria=>
                categoria.id===id
        );
    document.getElementById(
        "titulo-categoria-productos"
    ).textContent =
        "Productos - " +
        categoria.nombre;
    mostrarProductos();
}


/* =========================
   TODOS LOS PRODUCTOS
========================= */
function mostrarTodosProductos(){
    categoriaActual = null;
    mostrarVista(
        "vista-productos"
    );
    document.getElementById(
        "titulo-categoria-productos"
    ).textContent =
        "Todos los productos";
    mostrarProductos();
}

document.getElementById(
    "btn-volver-dashboard"
).addEventListener(
    "click",
    ()=>{
        mostrarVista(
            "vista-dashboard"
        );
    }
);


/* =========================
   MOSTRAR PRODUCTOS
========================= */
function mostrarProductos(){
    const lista =
        document.getElementById(
            "lista-productos"
        );
    lista.innerHTML = "";
    let productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    const usuario =
        JSON.parse(
            localStorage.getItem(
                "usuarioActivo"
            )
        );
    productos =
        productos.filter(
            producto=>
                producto.usuarioId===
                usuario.id
        );
    if(
        categoriaActual!==null
    ){
        productos =
            productos.filter(
                producto=>
                    producto.categoriaId===
                    categoriaActual
            );
    }
    if(
        productos.length===0
    ){
        lista.innerHTML =
        `
        <div class="alert alert-light">
            No existen productos.
        </div>
        `;
        return;
    }
    productos.forEach(
        producto=>{
            lista.innerHTML +=
                crearTarjetaProducto(
                    producto
                );
        }
    );
}

/* =========================
   TARJETA
========================= */
function crearTarjetaProducto(producto){
    const categorias =
        obtenerCategoriasUsuario();
    const categoria =
        categorias.find(
            categoria=>
                categoria.id===
                producto.categoriaId
        );
    return `
    <div class="card shadow-sm mb-3">
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <h5> 📦 ${producto.nombre}</h5>
                    <p>
                        <strong>ID Producto:</strong>
                        ${producto.id}
                    </p>
                    <small class="text-secondary">
                        ${categoria ? categoria.nombre : "Sin categoría"}
                    </small>
                    
                </div>
                <span class="badge bg-dark">
                    Stock: ${producto.stock}
                </span>
            </div>
            <hr>
            <p>${producto.descripcion || "Sin descripción."}</p>
            <h5 class="text-success">$${producto.precio}</h5>
            <p>
                <strong>Proveedor:</strong>
                ${
                    producto.proveedor
                    ? producto.proveedor.nombre
                    : "Sin proveedor"
                }
            </p>

            <p>
                <strong>ID Proveedor:</strong>
                ${
                    producto.proveedor
                    ? producto.proveedor.id
                    : "-"
                }
            </p>
            <p><strong>Fecha ingreso:</strong>${producto.fechaIngreso}</p>

            <p><strong>Estado:</strong>
                ${
                    producto.activo
                    ? "Activo"
                    : "Inactivo"
                } 
            </p>
            <div class="d-flex gap-2 mt-3">
                <button
                    class="btn btn-outline-warning flex-fill"
                    onclick="editarProducto(${producto.id})">
                    ✏ Editar
                </button>
                <button
                    class="btn btn-outline-danger flex-fill"
                    onclick="eliminarProducto(${producto.id})">
                    🗑 Eliminar
                </button>
            </div>
        </div>
    </div>
    `;
}

/* =========================
   EDITAR PRODUCTO
========================= */
function editarProducto(id){
    const productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    const producto =
        productos.find(
            producto=>
                producto.id===id
        );
    productoEditando = id;
    categoriaActual = producto.categoriaId;
    document.getElementById(
        "titulo-modal-producto"
    ).textContent =
        "Editar Producto";
    cargarCategoriasSelect();
    document.getElementById(
        "nombre-producto"
    ).value =
        producto.nombre;
    document.getElementById(
        "descripcion-producto"
    ).value =
        producto.descripcion;
    document.getElementById(
        "precio-producto"
    ).value =
        producto.precio;
    document.getElementById(
        "stock-producto"
    ).value =
        producto.stock;
    
    document.getElementById(
        "activo-producto"
    ).value =
        String(
            producto.activo
        );
    document.getElementById(
        "fecha-ingreso"
    ).value =
        producto.fechaIngreso;

    

    document.getElementById(
        "proveedor-nombre"
    ).value =
        producto.proveedor
        ? producto.proveedor.nombre
        : "";
        
        
    document.getElementById(
        "categoria-producto"
    ).value =
        producto.categoriaId;
    modalProducto.show();
}

/* =========================
   ELIMINAR PRODUCTO
========================= */
function eliminarProducto(id){
    if(
        !confirm(
            "¿Desea eliminar este producto?"
        )
    ){
        return;
    }
    let productos =
        JSON.parse(
            localStorage.getItem(
                "productos"
            )
        ) || [];
    productos =
        productos.filter(
            producto=>
                producto.id!==id
        );
    localStorage.setItem(
        "productos",
        JSON.stringify(
            productos
        )
    );
    mostrarProductos();
    actualizarCategorias();
    actualizarDashboard();
}

/* =========================
   BUSCADOR
========================= */
const buscador =
    document.getElementById(
        "buscar-producto"
    );
if(buscador){
    buscador.addEventListener(
        "keyup",
        buscarProductos
    );
}
function buscarProductos(){
    const texto =
        document.getElementById(
            "buscar-producto"
        ).value.toLowerCase();
    const tarjetas =
        document.querySelectorAll(
            "#lista-productos .card"
        );
    tarjetas.forEach(
        tarjeta=>{
            if(
                tarjeta.innerText
                .toLowerCase()
                .includes(texto)
            ){
                tarjeta.style.display =
                    "block";
            }
            else{
                tarjeta.style.display =
                    "none";
            }
        }
    );
}


