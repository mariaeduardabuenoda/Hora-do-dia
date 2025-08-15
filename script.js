function carregar() {
    // Obtém referências aos elementos HTML
    var msg = document.getElementById('msg');
    var img = document.getElementById('imagem');

    // Obtém a hora atual
    var data = new Date();
    var hora = data.getHours();

    // Atualiza a mensagem com a hora atual
    msg.innerHTML = `Agora são ${hora} horas.`;

    // Define a imagem e a cor de fundo com base na hora do dia
    if (hora >= 0 && hora < 12) {
        // Bom Dia
        img.src = 'fotomanha.png';
        document.body.style.background = '#e2cd9f';
    } else if (hora >= 12 && hora < 18) {
        // Boa Tarde
        img.src = 'fototarde.png';
        document.body.style.background = '#b9846f';
    } else {
        // Boa Noite
        img.src = 'fotonoite.png';
        document.body.style.background = '#515154';


        window.prompt= ('Digite o seu nome!')
    }
}


