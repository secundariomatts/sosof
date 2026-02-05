 const botaoNao = document.getElementById("nao");
    const botaoSim = document.getElementById("sim")

    let altura = 15;
    let largura = 30;
    function aumentarBotao() {
      largura +=10;
      altura += 5;

      botaoSim.style.paddingRight = largura + 'px';
      botaoSim.style.paddingTop = altura + 'px';
    }
    let alt = 15;
    let lar = 30
    function diminuirBotao() {
      lar -= 2;
      alt -= 1;

      botaoNao.style.paddingRight = lar + 'px';
      botaoNao.style.paddingTop = alt + 'px';
    }

    
    botaoNao.addEventListener("click", aumentarBotao);
    botaoNao.addEventListener("click", diminuirBotao);

    

    