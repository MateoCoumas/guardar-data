const texto = document.getElementById("inputText");
const guardar = document.getElementById("buttonText");

guardar.addEventListener("click", function() {
    localStorage.setItem("item", texto.value)
    texto.value = ""
});