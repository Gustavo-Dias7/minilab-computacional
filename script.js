window.onload = function () {
  const texto = document.getElementById("boot-text");
  const progress = document.querySelector(".progress");
  const bootScreen = document.getElementById("boot-screen");

  let mensagens = [
    "Inicializando sistema...",
    "Carregando BIOS...",
    "Detectando hardware...",
    "Inicializando memória RAM...",
    "Carregando sistema operacional...",
    "Finalizando..."
  ];

  let i = 0;
  let progresso = 0;

  function atualizarBoot() {
    if (i < mensagens.length) {
      texto.innerHTML += mensagens[i] + "<br>";
      i++;
      progresso += 15;
      progress.style.width = progresso + "%";

      setTimeout(atualizarBoot, 800);
    } else {
      setTimeout(() => {
        bootScreen.style.opacity = "0";
        bootScreen.style.transition = "0.5s";

        setTimeout(() => {
          bootScreen.style.display = "none";
        }, 500);
      }, 800);
    }
  }

  atualizarBoot();
};


function mostrarInfo(componente) {
  const info = document.getElementById("info");

  if (componente === "cpu") {
    info.innerHTML = `
      <h2>CPU</h2>
      <h4>É o “cérebro” do computador, responsável por processar instruções e executar tarefas. Quanto mais potente, mais rápido o sistema responde.
      </h4>
    `;
  }

  else if (componente === "ram") {
    info.innerHTML = `
      <h2>Memória RAM</h2>
      <h4>Armazena temporariamente os dados que estão sendo usados no momento. Mais memória permite abrir mais programas sem travar.
      </h4>
    `;
  }

  else if (componente === "armazenamento") {
    info.innerHTML = `
      <h2>HD / SSD</h2>
      <h4>São responsáveis por guardar arquivos e o sistema operacional. O SSD é muito mais rápido que o HD na leitura e gravação.
      </h4>
    `;
  }

  else if (componente === "placa") {
    info.innerHTML = `
      <h2>Placa-mãe</h2>
      <h4>Conecta todos os componentes do computador, permitindo que eles se comuniquem. É a base que faz tudo funcionar junto.
      </h4>
    `;
  }
  else if (componente === "Video") {
    info.innerHTML = `
      <h2>Placa de Video</h2>
      <h4>Responsável por processar gráficos e imagens, essencial para jogos e edição. Quanto mais potente, melhor a qualidade e desempenho visual.
      </h4>
    `;
  }  
}
