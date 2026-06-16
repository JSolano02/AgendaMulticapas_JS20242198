export default class Contacto {
    constructor(nombre, apellido, telefono) {
        this.nombre = nombre.trim();
        this.apellido = apellido.trim();
        this.telefono = telefono.trim();
    }

    coincideCon(texto) {
        const valor = texto.toLowerCase();
        return this.nombre.toLowerCase().includes(valor)
            || this.apellido.toLowerCase().includes(valor)
            || this.telefono.toLowerCase().includes(valor);
    }
}
