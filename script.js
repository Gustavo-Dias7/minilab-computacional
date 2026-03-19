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