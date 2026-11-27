import { iTorneo } from "../interfaces/iTorneo.js";
import { mTorneo } from "../models/mTorneo.js";
import { mInscripcion } from "../models/mInscripcion.js";
import { cInscripcion } from "./cInscripcion.js";

export class cTorneo {
  private modelo: mTorneo;
  private vista: iTorneo;
  private ctrlInscripcion: cInscripcion;

  constructor(modelo: mTorneo, vista: iTorneo, ctrlInscripcion: cInscripcion) {
    this.modelo = modelo;
    this.vista = vista;
    this.ctrlInscripcion = ctrlInscripcion;
  }

  iniciar(): void {
    this.pedirSiguiente();
  }

  private pedirSiguiente(): void {
    this.vista.solicitarInscripcion(() => {
      this.ctrlInscripcion.solicitarInscripcion((inscripcion: mInscripcion | null) => {
        if (inscripcion !== null) {
          this.modelo.procesarInscripcion(inscripcion);
          this.vista.reportarInscripcion(
            inscripcion.nombre,
            inscripcion.calcularPago(),
            inscripcion.cuposSala()
          );
          this.vista.reportarTotales(
            this.modelo.pozoTotal(),
            this.modelo.porcentajeEscuadra(),
            this.modelo.totalCupos()
          );
        }
      });
    });
  }
}
