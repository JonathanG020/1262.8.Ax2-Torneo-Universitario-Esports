export class mInscripcion {
    constructor(nombre) {
        this._nombre = "";
        this.nombre = nombre;
    }
    set nombre(valor) {
        this._nombre = valor.trim();
    }
    get nombre() {
        return this._nombre;
    }
    calcularPago() {
        return 0;
    }
    cuposSala() {
        return 1;
    }
    esEscuadra() {
        return false;
    }
}
