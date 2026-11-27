import { iTorneo } from "../interfaces/iTorneo.js";

export class vTorneoPlain implements iTorneo {
  private listaSalida: HTMLPreElement;
  private btnNueva: HTMLButtonElement;
  private cbSolicitar!: (tipo: "Individual" | "Escuadra") => void;
  private lineasPagos: string = "";

  constructor() {
    this.listaSalida = document.getElementById("salida-torneo") as HTMLPreElement;
    this.btnNueva = document.getElementById("btn-nueva-inscripcion") as HTMLButtonElement;
    this.btnNueva.onclick = () => {
      if (this.cbSolicitar) {
        this.cbSolicitar("Individual");
      }
    };
  }

  solicitarInscripcion(cb: (tipo: "Individual" | "Escuadra") => void): void {
    this.cbSolicitar = cb;
  }

  reportarInscripcion(nombre: string, monto: number, cupos: number): void {
    const montoFormateado = Number.isInteger(monto) ? monto : monto.toFixed(2);
    this.lineasPagos += `${nombre} paga: $${montoFormateado} | Estaciones: ${cupos}\n`;
    this.listaSalida.textContent = this.lineasPagos;
  }

  reportarTotales(
    pozoTotal: number,
    porcentajeEscuadra: number,
    totalCupos: number
  ): void {
    const pozoFormateado = Number.isInteger(pozoTotal) ? pozoTotal : pozoTotal.toFixed(2);
    const porcentajeFormateado = Number.isInteger(porcentajeEscuadra)
      ? `${porcentajeEscuadra}`
      : porcentajeEscuadra.toFixed(2);
    this.listaSalida.textContent =
      `${this.lineasPagos}\n` +
      `Pozo total recaudado: $${pozoFormateado}\n` +
      `Porcentaje de inscripciones en Escuadra: ${porcentajeFormateado}%\n` +
      `Total de estaciones requeridas: ${totalCupos}`;
  }
}
