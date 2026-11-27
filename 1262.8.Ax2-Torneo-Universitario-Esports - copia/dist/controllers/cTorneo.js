export class cTorneo {
    constructor(modelo, vista, ctrlInscripcion) {
        this.modelo = modelo;
        this.vista = vista;
        this.ctrlInscripcion = ctrlInscripcion;
    }
    iniciar() {
        this.pedirSiguiente();
    }
    pedirSiguiente() {
        this.vista.solicitarInscripcion(() => {
            this.ctrlInscripcion.solicitarInscripcion((inscripcion) => {
                if (inscripcion !== null) {
                    this.modelo.procesarInscripcion(inscripcion);
                    this.vista.reportarInscripcion(inscripcion.nombre, inscripcion.calcularPago(), inscripcion.cuposSala());
                    this.vista.reportarTotales(this.modelo.pozoTotal(), this.modelo.porcentajeEscuadra(), this.modelo.totalCupos());
                }
            });
        });
    }
}
