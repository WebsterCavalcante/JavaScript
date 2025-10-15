function carregar(){
    let mensagem = window.document.querySelector('div#mensagem');
    let imagem = window.document.querySelector('img#imagem');
    let data = new Date();
    let hora = data.getHours();
    mensagem.innerHTML = `Agora são ${hora} horas`;
    if (hora >= 0 && hora < 12){
        //dia
        imagem.src = 'img/dia.webp'
        document.body.style.background = 'rgb(227, 238, 127)'
    }else if (hora >= 12 && hora <18){
        imagem.src = 'img/tarde.webp'
        document.body.style.background = 'rgb(230, 159, 78)'
    }else{
        //noite
        imagem.src = 'img/noite.webp'
        document.body.style.background = 'rgb(33, 0, 94)'
    }
}
