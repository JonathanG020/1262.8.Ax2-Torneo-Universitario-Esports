export class mInscripcion {
  protected _nombre: string = "";

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  set nombre(valor: string) {
    this._nombre = valor.trim();
  }

  get nombre(): string {
    return this._nombre;
  }

  calcularPago(): number {
    return 0;
  }

  cuposSala(): number {
    return 1;
  }

  esEscuadra(): boolean {
    return false;
  }
}
