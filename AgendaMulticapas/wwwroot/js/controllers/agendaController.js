import Contacto from '../models/contacto.js';
import { obtenerContactos, guardarContacto } from '../services/agendaService.js';
import { validarContacto } from '../utils/validaciones.js';

const form = document.getElementById('formContacto');
const nombre = document.getElementById('nombre');
const apellido = document.getElementById('apellido');
const telefono = document.getElementById('telefono');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const totalContactos = document.getElementById('totalContactos');
const mensaje = document.getElementById('mensaje');
const estadoFormulario = document.getElementById('estadoFormulario');
const buscar = document.getElementById('buscar');
const btnActualizar = document.getElementById('btnActualizar');

let contactos = [];

document.addEventListener('DOMContentLoaded', cargarContactos);
form.addEventListener('submit', registrarContacto);
buscar.addEventListener('input', filtrarContactos);
btnActualizar.addEventListener('click', cargarContactos);

async function cargarContactos() {
    mostrarMensaje('', '');
    totalContactos.textContent = 'Cargando contactos...';
    cuerpoTabla.innerHTML = filaVacia('Buscando contactos guardados.');
    btnActualizar.disabled = true;

    try {
        contactos = await obtenerContactos();
        pintarContactos(contactos);
        totalContactos.textContent = `${contactos.length} contactos registrados`;
    } catch (error) {
        totalContactos.textContent = 'No fue posible cargar la lista';
        cuerpoTabla.innerHTML = filaVacia('No hay datos para mostrar.');
        mostrarMensaje(error.message, 'error');
    } finally {
        btnActualizar.disabled = false;
    }
}

async function registrarContacto(evento) {
    evento.preventDefault();

    const contacto = new Contacto(nombre.value, apellido.value, telefono.value);
    const error = validarContacto(contacto);

    if (error) {
        mostrarMensaje(error, 'error');
        return;
    }

    estadoFormulario.textContent = 'Guardando...';
    form.querySelector('button').disabled = true;

    try {
        await guardarContacto(contacto);
        form.reset();
        mostrarMensaje('Contacto guardado correctamente.', 'exito');
        await cargarContactos();
    } catch (error) {
        mostrarMensaje(error.message, 'error');
    } finally {
        estadoFormulario.textContent = '';
        form.querySelector('button').disabled = false;
    }
}

function filtrarContactos() {
    const texto = buscar.value.trim();
    const resultado = texto ? contactos.filter(contacto => contacto.coincideCon(texto)) : contactos;
    pintarContactos(resultado);
}

function pintarContactos(lista) {
    if (!lista.length) {
        cuerpoTabla.innerHTML = filaVacia('No se encontraron contactos.');
        return;
    }

    cuerpoTabla.innerHTML = lista
        .map(contacto => `
            <tr>
                <td>${limpiar(contacto.nombre)}</td>
                <td>${limpiar(contacto.apellido)}</td>
                <td>${limpiar(contacto.telefono)}</td>
            </tr>
        `)
        .join('');
}

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = texto ? `mensaje ${tipo}` : 'mensaje oculto';
}

function filaVacia(texto) {
    return `<tr><td class="vacio" colspan="3">${texto}</td></tr>`;
}

function limpiar(valor) {
    return valor.replace(/[&<>"']/g, caracter => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    }[caracter]));
}
