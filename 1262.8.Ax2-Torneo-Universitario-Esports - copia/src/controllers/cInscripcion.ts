import { iInscripcion } from "../interfaces/iInscripcion.js";
import { mInscripcion } from "../models/mInscripcion.js";
import { mIndividual } from "../models/mIndividual.js";
import { mEscuadra } from "../models/mEscuadra.js";

export class cInscripcion {
  private vista: iInscripcion;
  private callback!: (instancia: mInscripcion | null) => void;

  constructor(vista: iInscripcion) {
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
    this.vista.onCancelar(() => this.btCancelarOnClick());
  }

  solicitarInscripcion(cb: (instancia: mInscripcion | null) => void): void {
    this.callback = cb;
    this.vista.mostrar();
  }

  private btAceptarOnClick(): void {
    const nombre = this.vista.nombre.trim();
    if (nombre === "") {
      window.alert("Ingresa el nombre del participante o equipo.");
      return;
    }

    let instancia: mInscripcion;
    if (this.vista.tipo === "Escuadra") {
      instancia = new mEscuadra(nombre, this.vista.suplentes);
    } else {
      instancia = new mIndividual(nombre, this.vista.esMiembroClub);
    }
    this.vista.ocultar();
    this.callback(instancia);
  }

  private btCancelarOnClick(): void {
    this.vista.ocultar();
    this.callback(null);
  }
}
