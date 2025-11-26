document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const erro = document.getElementById("erro");

  const usuarioCorreto = "admin";
  const senhaCorreta = "1234";

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita o envio do formulário padrão

    const user = document.getElementById("usuario").value.trim();
    const pass = document.getElementById("senha").value;

    if (!user || !pass) {
      erro.textContent = "Preencha usuário e senha.";
      return;
    }

    if (user === usuarioCorreto && pass === senhaCorreta) {
      // Armazena no localStorage que o usuário está logado
      localStorage.setItem("logado", "true");
      
      // Redireciona para a página principal, ajustando o caminho
      // Se o login.html estiver na raiz, e o index.html na pasta public, o caminho será:
      window.location.href = "index.html"; // ou ajuste conforme necessário
    } else {
      erro.textContent = "Usuário ou senha incorretos!";
    }
  });
});
