let Amigo = {
    nome:'josé',
    sexo:'M',
    peso:85.4,
    engordar(p){
        this.peso += p; //this é referente ao objeto, acho que é o mesmo que "self" no Python.
    }
}

Amigo.engordar(2);
console.log(`${Amigo.nome} pesa ${Amigo.peso}Kg`);
