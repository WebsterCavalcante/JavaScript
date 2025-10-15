function verificar(){
    let data = new Date();
    let ano = data.getFullYear();
    let form_ano = document.querySelector('input#text_ano');
    let res = document.querySelector('div#res');
//Restrição
    if (form_ano.value.length == 0 || Number(form_ano.value) > ano){
        window.alert('[ERRO] verifique se os dados estão corretos e tente novamente');
    }else{
        let sexo = document.getElementsByName('sexo');
        let idade = ano  - Number(form_ano.value);
        genero = '';
        let img = document.createElement('img'); // Cria uma TAG HTML
        img.setAttribute('id','foto'); // Cria um ATRIBUTO HTML
        //Imagem fica abaixo
        if (sexo[0].checked){
            genero = 'Homem';
            if (idade >=0  && idade < 10){
                //criança
                img.setAttribute('src','img/H-bebe.webp');// Cria um ATRIBUTO HTML
            } else if (idade < 21){
                //Jovem
                img.setAttribute('src', 'img/H-jovem.webp');
            } else if (idade < 50){
                //adulto
                img.setAttribute('src', 'img/H-adulto.webp');
            } else{
                // idoso
                img.setAttribute('Src', 'img/H-idoso.webp');
            }
        } else{
            genero = 'Mulher';
            if (idade >=0  && idade < 10){
                //criança
                img.setAttribute('src', 'img/M-bebe.webp');
            } else if (idade < 21){
                //Jovem
                img.setAttribute('src', 'img/M-jovem.webp');
            } else if (idade < 50){
                //adulto
                img.setAttribute('src','img/M-adulta.webp');
            } else{
                // idoso
                img.setAttribute('src','img/M-idosa.webp');
            }
        }
        res.innerHTML = `<p>Você é ${genero} com ${idade} de idade</p>`;
        res.appendChild(img)
    }
}