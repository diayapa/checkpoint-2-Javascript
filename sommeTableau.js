function sommeTableau(tab){
 
    let somme = 0
     
    for (let i=1;i<tab.length;i++){
        somme+=tab[i]
    }

    return (somme)

}

let nombre=[2,7,4,8,12,10,9]
console.log(sommeTableau(nombre))