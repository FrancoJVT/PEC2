import * as bootstrap from "bootstrap";

/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';

/**
 * Write any other JavaScript below
 */

+(function () {
  const university = "UOC";
  console.log(`Hello, ${university}!`);
})();

//Para el formulario de contacto
const form = document.getElementById("contactForm");
    const message = document.getElementById("formMessage");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      message.textContent = "Tu mensaje ha sido enviado ✔️";
      message.style.color = "green";
      form.reset();
    });