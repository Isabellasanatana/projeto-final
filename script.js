let historicoTelas = [];

function mostrarTela(tela){

  const atual = document.querySelector("section:not(.hidden)");

  if(atual && atual.id !== tela){
    historicoTelas.push(atual.id);
  }

  document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("hidden");
  });

  document.getElementById(tela).classList.remove("hidden");
}

// VOLTAR — retorna para a última tela visitada
function voltar(){

  const anterior = historicoTelas.pop();

  document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("hidden");
  });

  document.getElementById(anterior || "home").classList.remove("hidden");

}

// LOGIN
function login(){

  // trim() remove espaços acidentais (ex: autofill do navegador)
  // e o email é normalizado para minúsculas, já que email não deve ser case-sensitive
  const email = document.getElementById("email").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value.trim();

  if(!email || !senha){
    alert("Preencha todos os campos!");
    return;
  }

  const usuarioSalvo =
  JSON.parse(localStorage.getItem("usuario"));

   // CADASTRAR
  if(!usuarioSalvo){

    const novoUsuario = {
      email,
      senha
    };

    localStorage.setItem(
      "usuario",
      JSON.stringify(novoUsuario)
    );

    localStorage.setItem("logado","true");

    alert("Conta criada com sucesso!");

    mostrarTela("perfil");

    return;
  }

  // LOGIN
  if(
    email === usuarioSalvo.email &&
    senha === usuarioSalvo.senha
  ){

    localStorage.setItem("logado","true");

    alert("Login realizado!");

    mostrarTela("dashboard");

  }else if(email !== usuarioSalvo.email){

    // Já existe uma conta cadastrada neste navegador com OUTRO email
    alert("Já existe uma conta cadastrada neste navegador com o email: " + usuarioSalvo.email + "\nUse esse email para entrar, ou limpe os dados do site para cadastrar uma nova conta.");

  }else{

    alert("Senha incorreta para o email " + email + ".");

  }

}

// PERFIL
function salvarPerfil(){

  const perfil = {

    nome:
    document.getElementById("nomeOrg").value,

    tipo:
    document.getElementById("tipoOrg").value,

    area:
    document.getElementById("areaOrg").value

  };

  localStorage.setItem(
    "perfil",
    JSON.stringify(perfil)
  );

  alert("Perfil salvo!");

  mostrarTela("dashboard");
}

// DASHBOARD
function carregarDashboard(){

  document.getElementById("lideranca").textContent = "Carregando...";

  document.getElementById("salario").textContent = "15%";

}

// METAS
function adicionarMeta(){

  const meta = {

    titulo:
    document.getElementById("tituloMeta").value,

    descricao:
    document.getElementById("descricaoMeta").value,

    prazo:
    document.getElementById("prazoMeta").value

  };

  let metas =
  JSON.parse(localStorage.getItem("metas")) || [];

  metas.push(meta);

  localStorage.setItem(
    "metas",
    JSON.stringify(metas)
  );

  mostrarMetas();
}

// MOSTRAR METAS
function mostrarMetas(){

  const lista =
  document.getElementById("listaMetas");

  lista.innerHTML = "";

  const metas =
  JSON.parse(localStorage.getItem("metas")) || [];

  metas.forEach((meta, index)=>{

    const li =
    document.createElement("li");

    li.innerHTML = `
      <strong>${meta.titulo}</strong><br>
      ${meta.descricao}<br>
      📅 ${meta.prazo}
      <br><br>

  <button onclick="removerMeta(${index})">
    Excluir Meta
  </button>
    `;

    lista.appendChild(li);

  });
}

// FUNÇÃO SEPARADA
function removerMeta(index){

  let metas =
  JSON.parse(localStorage.getItem("metas")) || [];

  metas.splice(index, 1);

  localStorage.setItem(
    "metas",
    JSON.stringify(metas)
  );

  mostrarMetas();

}

// LOGOUT
function logout(){

  localStorage.removeItem("logado");

  alert("Logout realizado!");

  mostrarTela("home");
}

// VERIFICAR LOGIN
function verificarLogin(){

  const logado =
  localStorage.getItem("logado");

  if(logado === "true"){
    mostrarTela("dashboard");
  }else{
    mostrarTela("home");
  }

}

// INICIAR SITE

window.addEventListener("load", () => {

    verificarLogin();
    carregarDashboard();
    mostrarMetas();
    carregarDados();
    carregarLideranca();

});


function mostrarSenha(){

  const senha =
  document.getElementById("senha");

  const icone =
  document.getElementById("iconeSenha");

  if(senha.type === "password"){

    senha.type = "text";

    icone.textContent = "💜";

  }else{

    senha.type = "password";

    icone.textContent = "🤍";

  }

}

function enviarAjuda(){

  const nome =
  document.getElementById("nomeAjuda").value;

  const mensagem =
  document.getElementById("mensagemAjuda").value;

  if(nome === "" || mensagem === ""){
    alert("Preencha todos os campos.");
    return;
  }

  alert("Solicitação enviada com sucesso!");

}

async function carregarDados() {

    try {

        const resposta = await fetch("https://api.worldbank.org/v2/country/BRA/indicator/SL.TLF.CACT.FE.ZS?format=json");

        const dados = await resposta.json();

        console.log(dados);

        // Procura o primeiro registro que tenha um valor válido
        const registro = dados[1].find(item => item.value !== null);

        if (registro) {

            document.getElementById("participacao").textContent =
                registro.value.toFixed(1) + "%";

        } else {

            document.getElementById("participacao").textContent = "Sem dados";

        }

    } catch (erro) {

        console.error("Erro ao carregar API:", erro);

        document.getElementById("participacao").textContent = "Erro";

    }

}

// LIDERANÇA FEMININA — % de mulheres no parlamento nacional (Brasil)
// Fonte: World Bank API — indicador SG.GEN.PARL.ZS
async function carregarLideranca() {

    try {

        const resposta = await fetch("https://api.worldbank.org/v2/country/BRA/indicator/SG.GEN.PARL.ZS?format=json&per_page=20");

        const dados = await resposta.json();

        // Procura o registro mais recente com valor válido
        const registro = dados[1].find(item => item.value !== null);

        const card = document.getElementById("lideranca");
        const barra = card.closest(".card").querySelector(".bar-fill");

        if (registro) {

            const valor = registro.value.toFixed(1);

            card.textContent = valor + "%";

            if (barra) {
                barra.style.width = valor + "%";
            }

        } else {

            card.textContent = "Sem dados";

        }

    } catch (erro) {

        console.error("Erro ao carregar liderança feminina:", erro);

        document.getElementById("lideranca").textContent = "Erro";

    }

}