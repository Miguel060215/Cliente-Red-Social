import * as api from './api.js';

const listaUsuarios = document.getElementById('lista-usuarios');
const listaPublicaciones = document.getElementById('lista-publicaciones');
const listaComentarios = document.getElementById('lista-comentarios');
const inputBuscar = document.getElementById('input-buscar');
const btnBuscar = document.getElementById('btn-buscar');

async function init() {
    try {
        const usuarios = await api.getUsuarios();
        console.log("usuarios cargados:",usuarios);
        listaUsuarios.innerHTML = usuarios.map(u => `
            <div>ID: ${u.id} | ${u.name} | ${u.email} | ${u.address.city}</div>
        `).join('');

        const posts = await api.getPublicaciones();
        console.log("Posts cargados: ",posts);
        renderPublicaciones(posts);
    } catch (error) {
        console.error("Error al cargar datos iniciales:", error);
    }
}

function renderPublicaciones(postsRecibidos) {
    const lista = Array.isArray(postsRecibidos) ? postsRecibidos : [postsRecibidos];
    
    listaPublicaciones.innerHTML = lista.map(p => `
        <div class="post-item" data-id="${p.id}" style="cursor:pointer; border:1px solid #ccc; margin:5px; padding:5px;">
            <p><strong>${p.title}</strong> (User: ${p.userId})</p>
            <p>${p.body}</p>
            <p>Id Publicacion: ${p.id}</p>
        </div>
    `).join('');
}

listaPublicaciones.addEventListener('click', async (e) => {
    const target = e.target.closest('.post-item');
    if (target) {
        const postId = target.getAttribute('data-id');
       try {
            const comentarios = await api.getComentarios(postId);
            if (Array.isArray(comentarios)) {
                listaComentarios.innerHTML = comentarios.map(c => `
                    <p><strong>${c.email}:</strong> ${c.body}</p>
                `).join('');
            } else {
                listaComentarios.innerHTML = "<p>Sin comentarios disponibles.</p>";
            }
        } catch (error) {
            console.error("Error al obtener comentarios:", error);
        }
    }
});

btnBuscar.addEventListener('click', async (e) => {
    e.preventDefault();
    const id = inputBuscar.value.trim();
    if (id) {
        try {
            const post = await api.getPublicacionById(id);
            if (post && post.id) {
                renderPublicaciones(post);
                const comentarios = await api.getComentarios(post.id);
                console.log("Comentarios recibidos para "+ id+ ": ", comentarios);
                listaComentarios.innerHTML = Array.isArray(comentarios) 
                    ? comentarios.map(c => `<p><strong>${c.email}: </strong>${c.body}</p>`).join('')
                    : "<p>Sin comentarios</p>";
            } else {
                listaPublicaciones.innerHTML = `<p>Publicación no encontrada</p>`;
                listaComentarios.innerHTML = ""; 
            }
        } catch (error) {
            console.error("Error buscando publicación:", error);
            listaPublicaciones.innerHTML = `<p>Error con el servidor</p>`;
        }
    } else {
        alert("Por favor ingrese un ID");
    }
});

init();