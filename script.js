window.onload = function() {
  const email = localStorage.getItem("usuarioLogado");
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};
  const mensagens = usuarios[email]?.mensagens || [];
  atualizarLista(mensagens);
};

function adicionarMensagem() {
  const texto = document.getElementById("mensagem").value.trim();
  if (texto === "") {
    alert("Digite uma mensagem antes de adicionar.");
    return;
  }

  const data = new Date().toLocaleDateString("pt-BR");
  const novaMensagem = { texto, data };

  const email = localStorage.getItem("usuarioLogado");
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};
  usuarios[email].mensagens.push(novaMensagem);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  document.getElementById("mensagem").value = "";
  atualizarLista(usuarios[email].mensagens);
}
