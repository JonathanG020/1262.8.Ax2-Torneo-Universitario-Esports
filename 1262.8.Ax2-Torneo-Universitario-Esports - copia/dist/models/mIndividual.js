import { mInscripcion } from "./mInscripcion.js";
export class mIndividual extends mInscripcion {
    constructor(nombre, esMiembroClub) {
        super(nombre);
        this._esMiembroClub = false;
        this.esMiembroClub = esMiembroClub;
    }
    set esMiembroClub(valor) {
        this._esMiembroClub = Boolean(valor);
    }
    get esMiembroClub() {
        return this._esMiembroClub;
    }
    calcularPago() {
        const base = 8;
        return this._esMiembroClub ? base * 0.75 : base;
    }
    cuposSala() {
        const puestoBase = super.cuposSala();
        return this._esMiembroClub ? puestoBase + 1 : puestoBase;
    }
}
