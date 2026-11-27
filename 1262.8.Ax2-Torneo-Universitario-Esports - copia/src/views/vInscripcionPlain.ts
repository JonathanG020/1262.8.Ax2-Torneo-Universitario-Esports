import { iInscripcion } from "../interfaces/iInscripcion.js";

export class vInscripcionPlain implements iInscripcion {
  private contenedor: HTMLElement;
  private selTipo: HTMLSelectElement;
  private inpNombre: HTMLInputElement;
  private campoMiembro: HTMLElement;
  private chkMiembro: HTMLInputElement;
  private campoSuplentes: HTMLElement;
  private inpSuplentes: HTMLInputElement;
  private btnAceptar: HTMLButtonElement;
  private btnCancelar: HTMLButtonElement;

  constructor() {
    this.contenedor = document.getElementById("form-inscripcion") as HTMLElement;
    this.selTipo = document.getElementById("sel-tipo") as HTMLSelectElement;
    this.inpNombre = document.getElementById("inp-nombre") as HTMLInputElement;
    this.campoMiembro = document.getElementById("campo-miembro") as HTMLElement;
    this.chkMiembro = document.getElementById("chk-miembro") as HTMLInputElement;
    this.campoSuplentes = document.getElementById("campo-suplentes") as HTMLElement;
    this.inpSuplentes = document.getElementById("inp-suplentes") as HTMLInputElement;
    this.btnAceptar = document.getElementById("btn-aceptar") as HTMLButtonElement;
    this.btnCancelar = document.getElementById("btn-cancelar") as HTMLButtonElement;

    this.selTipo.onchange = () => this.actualizarCamposPorTipo();
  }

  get tipo(): "Individual" | "Escuadra" {
    return this.selTipo.value === "Escuadra" ? "Escuadra" : "Individual";
  }

  get nombre(): string {
    return this.inpNombre.value;
  }

  get esMiembroClub(): boolean {
    return this.chkMiembro.checked;
  }

  get suplentes(): number {
    return Number(this.inpSuplentes.value);
  }

  private actualizarCamposPorTipo(): void {
    const esEscuadra = this.tipo === "Escuadra";
    this.campoMiembro.style.display = esEscuadra ? "none" : "block";
    this.campoSuplentes.style.display = esEscuadra ? "block" : "none";
  }

  mostrar(): void {
    this.selTipo.value = "Individual";
    this.inpNombre.value = "";
    this.chkMiembro.checked = false;
    this.inpSuplentes.value = "0";
    this.actualizarCamposPorTipo();
    this.contenedor.style.display = "block";
  }

  ocultar(): void {
    this.contenedor.style.display = "none";
  }

  onAceptar(cb: () => void): void {
    this.btnAceptar.onclick = cb;
  }

  onCancelar(cb: () => void): void {
    this.btnCancelar.onclick = cb;
  }
}
