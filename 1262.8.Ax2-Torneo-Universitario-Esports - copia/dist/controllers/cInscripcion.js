import { mIndividual } from "../models/mIndividual.js";
import { mEscuadra } from "../models/mEscuadra.js";
export class cInscripcion {
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarInscripcion(cb) {
        this.callback = cb;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        const nombre = this.vista.nombre.trim();
        if (nombre === "") {
            window.alert("Ingresa el nombre del participante o equipo.");
            return;
        }
        let instancia;
        if (this.vista.tipo === "Escuadra") {
            instancia = new mEscuadra(nombre, this.vista.suplentes);
        }
        else {
            instancia = new mIndividual(nombre, this.vista.esMiembroClub);
        }
        this.vista.ocultar();
        this.callback(instancia);
    }
    btCancelarOnClick() {
        this.vista.ocultar();
        this.callback(null);
    }
}
