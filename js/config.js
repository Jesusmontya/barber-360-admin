// js/config.js

const SUPABASE_URL = 'https://mtutbshaygitldqhlrjs.supabase.co';
const SUPABASE_KEY = 'tu_llave_aqui'; 
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ESTA FUNCIÓN ES EL GUARDIÁN
function verificarAcceso() {
    const sesionActiva = sessionStorage.getItem('acceso_concedido');
    const esPaginaLogin = window.location.pathname.includes('index.html') || window.location.pathname === '/';

    if (!sesionActiva && !esPaginaLogin) {
        // Si no hay sesión y no estoy en el login, ¡VÁMONOS PARA AFUERA!
        window.location.href = 'index.html';
    }
}

// Se ejecuta automáticamente en cada página que cargue este script
verificarAcceso();
document.getElementById('btn-logout').addEventListener('click', () => {
    sessionStorage.removeItem('acceso_concedido'); // Rompemos el boleto
    window.location.href = 'index.html'; // De vuelta al login
});