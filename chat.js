let etapa = 0;

// descobre qual chat está aberto
let nomeContato = "Ana";

if(document.title == "Chat João") {

    nomeContato = "João";

}

id_enviar.onclick = () => {

    const texto = id_texto.value;

    if(texto == "") {

        alert("Digite uma mensagem");

        return;

    }

    // mensagem do usuário
    id_chat.innerHTML += `
    
        <div class="mensagem usuario">
            <strong>Você:</strong> ${texto}
        </div>
    
    `;

    // limpa o input
    id_texto.value = "";

    // respostas automáticas
    let resposta = "";

    if(etapa == 0) {

        resposta = "Tudo bem?";

    }
    else if(etapa == 1) {

        resposta = "Estou ótimo(a)!";

    }
    else if(etapa == 2) {

        resposta = "é sim kkk!!";

    }
    else {

        resposta = "gostei de conversar com você!";

    }

    // resposta do contato
    setTimeout(() => {

        id_chat.innerHTML += `
        
            <div class="mensagem outro">
                <strong>${nomeContato}:</strong> ${resposta}
            </div>
        
        `;

    }, 1000);

    etapa++;

};