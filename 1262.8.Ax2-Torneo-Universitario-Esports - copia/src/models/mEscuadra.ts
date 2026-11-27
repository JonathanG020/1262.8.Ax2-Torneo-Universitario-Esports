import { mInscripcion } from "./mInscripcion.js";

export class mEscuadra extends mInscripcion {
  private _suplentes: number = 0;

  constructor(nombre: string, suplentes: number) {
    super(nombre);
    this.suplentes = suplentes;
  }

  set suplentes(valor: number) {
    const num = Number(valor);
    this._suplentes = Number.isFinite(num) && num >= 0 ? Math.floor(num) : 0;
  }

  get suplentes(): number {
    return this._suplentes;
  }

  override calcularPago(): number {
    return 20 + 2 * this._suplentes;
  }

  override cuposSala(): number {
    return 5 + this._suplentes;
  }

  override esEscuadra(): boolean {
    return true;
  }
}
