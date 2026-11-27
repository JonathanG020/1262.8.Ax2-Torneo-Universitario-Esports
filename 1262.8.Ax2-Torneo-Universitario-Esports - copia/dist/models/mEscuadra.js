import { mInscripcion } from "./mInscripcion.js";
export class mEscuadra extends mInscripcion {
    constructor(nombre, suplentes) {
        super(nombre);
        this._suplentes = 0;
        this.suplentes = suplentes;
    }
    set suplentes(valor) {
        const num = Number(valor);
        this._suplentes = Number.isFinite(num) && num >= 0 ? Math.floor(num) : 0;
    }
    get suplentes() {
        return this._suplentes;
    }
    calcularPago() {
        return 20 + 2 * this._suplentes;
    }
    cuposSala() {
        return 5 + this._suplentes;
    }
    esEscuadra() {
        return true;
    }
}
