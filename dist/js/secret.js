// secret afin
const SECRET_WORD = "afin";
const TARGET_URL = "https://id.pinterest.com/pin/676384437818438004/";

function getSecretElements() {
  const popup = document.getElementById("popup");
  return {
    popup,
    form: popup ? popup.querySelector("form") : null,
    input: popup ? popup.querySelector(".pass-input") : null,
    passError: document.getElementById("passsalah"),
  };
}

function openSecretPopup() {
  const { popup, input, passError } = getSecretElements();
  if (!popup) return;

  popup.classList.add("is-open");
  if (passError) passError.style.display = "none";
  if (input) {
    input.value = "";
    input.focus();
  }
}

function closeSecretPopup() {
  const { popup, passError } = getSecretElements();
  if (!popup) return;

  popup.classList.remove("is-open");
  if (passError) passError.style.display = "none";
}

document.addEventListener("click", (e) => {
  const { popup } = getSecretElements();

  if (e.target.closest("#secret")) {
    e.preventDefault();
    openSecretPopup();
    return;
  }

  if (e.target.closest("#gtw")) {
    e.preventDefault();
    closeSecretPopup();
    return;
  }

  if (popup && e.target === popup) {
    closeSecretPopup();
  }
});

document.addEventListener("input", (e) => {
  if (!e.target.matches?.(".pass-input")) return;
  const { passError } = getSecretElements();
  if (passError) passError.style.display = "none";
});

document.addEventListener("submit", (e) => {
  const { popup, input, passError } = getSecretElements();
  if (!popup || !e.target.closest("#popup")) return;

  e.preventDefault();
  if (!input) return;

  if (input.value.trim().toLowerCase() === SECRET_WORD.toLowerCase()) {
    window.location.href = TARGET_URL;
  } else {
    if (passError) passError.style.display = "block";
    input.select();
  }
});

document.addEventListener("keydown", (e) => {
  const { popup } = getSecretElements();
  if (e.key === "Escape" && popup?.classList.contains("is-open")) {
    closeSecretPopup();
  }
});

