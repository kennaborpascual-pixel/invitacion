const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaInvitacion = document.getElementById('pantalla-invitacion');
const pantallaFormulario = document.getElementById('pantalla-formulario');
const pantallaResumen = document.getElementById('pantalla-resumen');

const btnIngresar = document.getElementById('btn-ingresar');
const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const btnConfirmar = document.getElementById('btn-confirmar');

const selectLugar = document.getElementById('select-lugar');
const selectMetro = document.getElementById('select-metro');
const selectHora = document.getElementById('select-hora');

const resumenLugar = document.getElementById('resumen-lugar');
const resumenMetro = document.getElementById('resumen-metro');
const resumenHora = document.getElementById('resumen-hora');

let escala = 1;

btnIngresar.addEventListener('click', () => {
    pantallaInicio.classList.add('oculto');
    pantallaInvitacion.classList.remove('oculto');
});

btnSi.addEventListener('click', () => {
    pantallaInvitacion.classList.add('oculto');
    pantallaFormulario.classList.remove('oculto');
});

btnNo.addEventListener('click', () => {
    escala += 0.3;
    btnSi.style.transform = `scale(${escala})`;
});

btnConfirmar.addEventListener('click', () => {
    resumenLugar.textContent = selectLugar.value;
    resumenMetro.textContent = selectMetro.value;
    resumenHora.textContent = selectHora.value;

    pantallaFormulario.classList.add('oculto');
    pantallaResumen.classList.remove('oculto');
});