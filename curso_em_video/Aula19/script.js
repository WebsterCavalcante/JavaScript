let test = 0;
let item_lista = [];
function adicionar(){
    let num = document.querySelector('input#num');
    let lista = window.document.querySelector('select#valores');
    if (num.value.length == 0){
        alert('[ERRO] por favor digite um valor.');
    } else if(num.value < 1 || num.value > 100){
        alert('Número invalidao digite um número entre 1 e 100.');
    } else {
        num = Number(num.value);
        let item = window.document.createElement('option');
        
        if (num == test){
            alert('O número já esta na lista. digite outro.');
        }else{
            item.text = `Valor ${num} adicionado.`;
            item.setAttribute('value',`${num}`);
            lista.appendChild(item);
            item_lista.push(num);
            test = num;
        }
        
    }
}

function confirmar(){
    let soma = 0;
    let media = 0;
    let total = 0;
    let menor = 0;
    let maior = 0;
    let resposta = window.document.querySelector('div#res')
    for (let i in item_lista){
        soma += item_lista[i]
        if (i == 0){
            menor = item_lista[i];
            maior = item_lista[i];
        } else{
            if (item_lista[i] > maior){
                maior = item_lista[i];
            } else if (item_lista[i] < menor){
                menor = item_lista[i];
            }
        }
        total++
    }
    media = soma / total;
    resposta.innerHTML = `
    <p>Ao todo, temos <strong>${total}</strong> números cadastrados<br/> 
    O maior valor informado foi <strong>${maior}</strong><br/>
    O menor valor informado foi <strong>${menor}</strong><br/>
    somando todos os valores temos <strong>${soma}</strong><br/>
    a media dos valores é <strong>${media.toFixed(2)}</strong></p>
    `;
    // total de numeros adicionados
    // maior valor
    // menor valor
    // a soma dos valores
    // a media dos valores

    // QUANDO ADICIONAR UM NOVO ITEM TEM QUE APAGAR TODO O RESULTADO ANTERIOR.

}