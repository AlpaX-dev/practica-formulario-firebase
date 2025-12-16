// Importaciones de librerias , son importantes para que funcione todo 
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Esto me lo da firebase
const firebaseConfig = {
    apiKey: "AIzaSyAG7y13pwi_h-h6XALyYrA-jRBGnU3WAOg",
    authDomain: "practica2-23812.firebaseapp.com",
    projectId: "practica2-23812",
    storageBucket: "practica2-23812.firebasestorage.app",
    messagingSenderId: "657013268518",
    appId: "1:657013268518:web:5ccc6efcb506e497a9c6e7",
    measurementId: "G-25Q5DYN2YP"
};

// Inicializamos la App y la Autenticación
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Esto activa el login

console.log("Sistema cargado correctamente.");

// para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para el ojo de la contraseña
function setupPasswordToggle(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    if (input && icon) {
        icon.addEventListener('click', () => {
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
}

// Activamos los ojos
setupPasswordToggle('login-password', 'toggleLoginPass');
setupPasswordToggle('reg-password', 'toggleRegPass');

// Todo el registro
const registroForm = document.getElementById('registroForm');

if (registroForm) {
    registroForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('reg-email').value;
        const pass1 = document.getElementById('reg-password').value;
        const pass2 = document.getElementById('reg-password-confirm').value;
        const nombre = document.getElementById('nombre').value;

        if (!validarEmail(email)) {
            alert("El formato del correo no es válido.");
            return;
        }

        if (pass1 !== pass2) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        try {
            
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass1);
            const user = userCredential.user;
            
            console.log("Usuario registrado:", user);
            console.log("Datos adicionales:", { nombre: nombre, fecha: new Date() });
            
            alert("¡Usuario registrado con éxito! Bienvenido " + email);
            window.location.href = 'index.html'; 

        } catch (error) {
            console.error("Error detallado:", error);
            if (error.code === 'auth/email-already-in-use') {
                alert("Ese correo ya está registrado.");
            } else if (error.code === 'auth/weak-password') {
                alert("La contraseña debe tener al menos 6 caracteres.");
            } else {
                alert("Error: " + error.message);
            }
        }
    });
}

// Login logica
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            // Usamos la función de login importada arriba
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const fechaEntrada = new Date();
            console.log("Login exitoso:", user.email);
            console.log("Hora de entrada:", fechaEntrada.toLocaleString());

            alert("Has entrado correctamente a las " + fechaEntrada.toLocaleTimeString());
            window.location.href = 'index.html';

        } catch (error) {
            console.error("Error login:", error);
            alert("Error al entrar: Correo o contraseña incorrectos.");
        }
    });
}