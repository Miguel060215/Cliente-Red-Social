//const BASE_URL = 'http://10.3.19.208:3000';
//const BASE_URL = 'http://192.168.1.73:3000';
const BASE_URL = 'http://localhost:3000';

export async function getUsuarios() {
    const res = await fetch(`${BASE_URL}/usuarios`);
    return await res.json();
}
export async function getPublicaciones() {
    const res = await fetch(`${BASE_URL}/publicaciones`);
    return await res.json();
}

export async function getPublicacionById(id) {
    const res = await fetch(`${BASE_URL}/publicaciones/${id}`);
    return await res.json();
}

export async function getComentarios(postId) {
    const res = await fetch(`${BASE_URL}/comentarios/${postId}`);
    return await res.json();
}