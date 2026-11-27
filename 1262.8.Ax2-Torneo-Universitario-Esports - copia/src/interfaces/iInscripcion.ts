export interface iInscripcion {
  readonly tipo: "Individual" | "Escuadra";
  readonly nombre: string;
  readonly esMiembroClub: boolean;
  readonly suplentes: number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(cb: () => void): void;
  onCancelar(cb: () => void): void;
}
