function contar(){
    let n_inicio = Number(window.document.querySelector('input#inicio').value);
    let n_fim = Number(window.document.querySelector('input#fim').value);
    let n_passo = Number(window.document.querySelector('input#passo').value);
    let resposta = window.document.querySelector('div#res');
    if (n_inicio.lenght == 0 ){
        resposta.innerHTML = `[ERRO]Impossivel Contar`;
    }else{
        if (n_passo <= 0){
            alert(`Não é possivel usar passo ${n_passo}, considerando passo 1`)
            n_passo = 1;
            resposta.innerHTML = ` `;
            for (n_inicio;n_inicio <= n_fim;n_inicio += n_passo){
                resposta.innerHTML += ` ${n_inicio}`;
            }
        }else {
            resposta.innerHTML = ` `;
            for (n_inicio;n_inicio <= n_fim;n_inicio += n_passo){
            resposta.innerHTML += ` ${n_inicio}`;
            }
        }
    }
}