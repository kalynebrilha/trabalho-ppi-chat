const usuarios = [

    {
        usuario: "jose",
        senha: "123"
    },

     {
        usuario: "kalyne",
        senha: "123"
    },

    {
        usuario: "joao",
        senha: "123"
    },

    {
        usuario: "maria",
        senha: "123"
    },
    {
        usuario: "mimmarcelo",
        senha: "Teste123"
    }

];

id_entrar.onclick = (e) => {

    e.preventDefault();

    const usuario = id_usuario.value;
    const senha = id_senha.value;

    let loginValido = false;

    usuarios.forEach((item) => {

        if(
            item.usuario == usuario &&
            item.senha == senha
        ) {
            loginValido = true;
        }

    });

    if(loginValido == true) {

        id_msg.innerText = "Login realizado!";

        setTimeout(() => {

            window.location = "chat.html";

        }, 1000);

    }
    else {

        id_msg.innerText = "Usuário ou senha inválidos";

    }

};