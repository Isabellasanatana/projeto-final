function mostrarTela(tela){

  document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("hidden");
  });

  document.getElementById(tela).classList.remove("hidden");
}

// LOGIN
function login(){

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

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

  }else{

    alert("Email ou senha incorretos!");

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

  document.getElementById("lideranca")
  .textContent = "32%";

  document.getElementById("salario")
  .textContent = "15%";

  document.getElementById("participacao")
  .textContent = "55%";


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
window.onload = ()=>{

  verificarLogin();
  carregarDashboard();
  mostrarMetas();

}



function mostrarSenha(){

  const senha =
  document.getElementById("senha");

  const icone =
  document.getElementById("iconeSenha");

  if(senha.type === "password"){

    senha.type = "text";

    icone.textContent = "💗";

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