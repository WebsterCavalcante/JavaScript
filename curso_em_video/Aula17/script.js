function contar(){
    let num = window.document.querySelector('input#inicio');
    let tabuada = window.document.querySelector('select#tabuada');
    tabuada.setAttribute('label',`${num} X 1 = ${num * 1}`);

    if (num.value.length == 0){
        alert('digite um número!');
    }else {
        num = Number(num.value);
        tabuada.innerHTML = ''
        for(let i=0; i <= 10; i++){
            let item = document.createElement('option');
            item.text =  `${num} x ${i} = ${num * i}`;
            tabuada.appendChild(item)
        }
    }
}