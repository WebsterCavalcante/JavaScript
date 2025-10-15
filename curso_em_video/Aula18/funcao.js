function par_impar(num){
    if(num % 2 == 0){
        return 'Par';
    }else {
        return 'Impar';
    }
}
let n = par_impar(12);
console.log(n)