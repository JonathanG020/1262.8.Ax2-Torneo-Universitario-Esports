export class vTorneoPlain {
    constructor() {
        this.lineasPagos = "";
        this.listaSalida = document.getElementById("salida-torneo");
        this.btnNueva = document.getElementById("btn-nueva-inscripcion");
        this.btnNueva.onclick = () => {
            if (this.cbSolicitar) {
                this.cbSolicitar("Individual");
            }
        };
    }
    solicitarInscripcion(cb) {
        this.cbSolicitar = cb;
    }
    reportarInscripcion(nombre, monto, cupos) {
        const montoFormateado = Number.isInteger(monto) ? monto : monto.toFixed(2);
        this.lineasPagos += `${nombre} paga: $${montoFormateado} | Estaciones: ${cupos}\n`;
        this.listaSalida.textContent = this.lineasPagos;
    }
    reportarTotales(pozoTotal, porcentajeEscuadra, totalCupos) {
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
