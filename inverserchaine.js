function inverserChaine(str) {
    let resultat = "";

    for (let i = str.length - 1; i >= 0; i--) {
        resultat += str[i];
    }

    return resultat;
}

console.log(inverserChaine("Gomycode"))