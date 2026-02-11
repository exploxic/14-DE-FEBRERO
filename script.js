let contador = 0;
let preguntas = [
  "¿Sabes que eres lo más bonito que me pasó?",
  "¿Prometes seguir a mi lado como lo has hecho siempre?",
  "¿Sabes que te amo mucho muchote verdad?"
];
let indicePregunta = 0;

function mostrarPantalla(id) {
  document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
  document.getElementById(id).classList.add('activa');
}

function comenzarJuego() {
  mostrarPantalla('nivel1');
  generarCorazones();
}

function generarCorazones() {
  const juego = document.getElementById('juego');

  let intervalo = setInterval(() => {
    let corazon = document.createElement('div');
    corazon.classList.add('corazon');
    corazon.innerHTML = "❤️";
    corazon.style.left = Math.random() * 90 + "%";
    juego.appendChild(corazon);

    corazon.onclick = () => {
      contador++;
      document.getElementById('contador').innerText = contador;
      corazon.remove();

      if (contador >= 10) {
        clearInterval(intervalo);
        setTimeout(() => mostrarPantalla('nivel2'), 800);
      }
    };

    setTimeout(() => corazon.remove(), 4000);
  }, 600);
}

function responder() {
  indicePregunta++;
  if (indicePregunta < preguntas.length) {
    document.getElementById('pregunta').innerText = preguntas[indicePregunta];
  } else {
    mostrarFinal();
  }
}

function mostrarFinal() {
  mostrarPantalla('final');

  let texto = 
  "No necesito fotos ni pruebas,\n" +
  "porque todo lo que siento por ti\n" +
  "vive aquí dentro.\n\n" +
  "Eres ternura cuando sonríes,\n" +
  "y fuego cuando me miras.\n\n" +
  "Gracias por existir,\n" +
  "por ser mi calma y mi locura.\n\n" +
  "Feliz 14 de febrero,\n" +
  "mi princesa hermosa ❤️";

  escribirCarta(texto);
}

function escribirCarta(texto) {
  let i = 0;
  const carta = document.getElementById('carta');
  carta.innerHTML = "";
  let intervalo = setInterval(() => {
    carta.innerHTML += texto.charAt(i).replace("\n", "<br>");
    i++;
    if (i >= texto.length) clearInterval(intervalo);
  }, 50);
}

// Pregunta inicial
document.getElementById('pregunta').innerText = preguntas[0];
