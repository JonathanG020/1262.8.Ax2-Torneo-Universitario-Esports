import { mInscripcion } from "./mInscripcion.js";

export class mTorneo {
  private acPozo: number = 0;
  private acCupos: number = 0;
  private cntInscripciones: number = 0;
  private cntEscuadras: number = 0;

  procesarInscripcion(inscripcion: mInscripcion): void {
    this.acPozo += inscripcion.calcularPago();
    this.acCupos += inscripcion.cuposSala();
    this.cntInscripciones++;
    if (inscripcion.esEscuadra()) {
      this.cntEscuadras++;
    }
  }

  pozoTotal(): number {
    return this.acPozo;
  }

  totalCupos(): number {
    return this.acCupos;
  }

  porcentajeEscuadra(): number {
    if (this.cntInscripciones === 0) {
      return 0;
    }
    return (this.cntEscuadras / this.cntInscripciones) * 100;
  }
}
