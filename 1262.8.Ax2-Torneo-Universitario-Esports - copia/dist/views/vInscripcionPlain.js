export class vInscripcionPlain {
    constructor() {
        this.contenedor = document.getElementById("form-inscripcion");
        this.selTipo = document.getElementById("sel-tipo");
        this.inpNombre = document.getElementById("inp-nombre");
        this.campoMiembro = document.getElementById("campo-miembro");
        this.chkMiembro = document.getElementById("chk-miembro");
        this.campoSuplentes = document.getElementById("campo-suplentes");
        this.inpSuplentes = document.getElementById("inp-suplentes");
        this.btnAceptar = document.getElementById("btn-aceptar");
        this.btnCancelar = document.getElementById("btn-cancelar");
        this.selTipo.onchange = () => this.actualizarCamposPorTipo();
    }
    get tipo() {
        return this.selTipo.value === "Escuadra" ? "Escuadra" : "Individual";
    }
    get nombre() {
        return this.inpNombre.value;
    }
    get esMiembroClub() {
        return this.chkMiembro.checked;
    }
    get suplentes() {
        return Number(this.inpSuplentes.value);
    }
    actualizarCamposPorTipo() {
        const esEscuadra = this.tipo === "Escuadra";
        this.campoMiembro.style.display = esEscuadra ? "none" : "block";
        this.campoSuplentes.style.display = esEscuadra ? "block" : "none";
    }
    mostrar() {
        this.selTipo.value = "Individual";
        this.inpNombre.value = "";
        this.chkMiembro.checked = false;
        this.inpSuplentes.value = "0";
        this.actualizarCamposPorTipo();
        this.contenedor.style.display = "block";
    }
    ocultar() {
        this.contenedor.style.display = "none";
    }
    onAceptar(cb) {
        this.btnAceptar.onclick = cb;
    }
    onCancelar(cb) {
        this.btnCancelar.onclick = cb;
    }
}
