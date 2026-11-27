import { mInscripcion } from "./mInscripcion.js";

export class mIndividual extends mInscripcion {
  private _esMiembroClub: boolean = false;

  constructor(nombre: string, esMiembroClub: boolean) {
    super(nombre);
    this.esMiembroClub = esMiembroClub;
  }

  set esMiembroClub(valor: boolean) {
    this._esMiembroClub = Boolean(valor);
  }

  get esMiembroClub(): boolean {
    return this._esMiembroClub;
  }

  override calcularPago(): number {
    const base = 8;
    return this._esMiembroClub ? base * 0.75 : base;
  }

  override cuposSala(): number {
    const puestoBase = super.cuposSala();
    return this._esMiembroClub ? puestoBase + 1 : puestoBase;
  }
}
