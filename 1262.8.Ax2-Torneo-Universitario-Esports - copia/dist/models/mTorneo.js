export class mTorneo {
    constructor() {
        this.acPozo = 0;
        this.acCupos = 0;
        this.cntInscripciones = 0;
        this.cntEscuadras = 0;
    }
    procesarInscripcion(inscripcion) {
        this.acPozo += inscripcion.calcularPago();
        this.acCupos += inscripcion.cuposSala();
        this.cntInscripciones++;
        if (inscripcion.esEscuadra()) {
            this.cntEscuadras++;
        }
    }
    pozoTotal() {
        return this.acPozo;
    }
    totalCupos() {
        return this.acCupos;
    }
    porcentajeEscuadra() {
        if (this.cntInscripciones === 0) {
            return 0;
        }
        return (this.cntEscuadras / this.cntInscripciones) * 100;
    }
}
