export interface iTorneo {
  solicitarInscripcion(cb: (tipo: "Individual" | "Escuadra") => void): void;
  reportarInscripcion(nombre: string, monto: number, cupos: number): void;
  reportarTotales(
    pozoTotal: number,
    porcentajeEscuadra: number,
    totalCupos: number
  ): void;
}
