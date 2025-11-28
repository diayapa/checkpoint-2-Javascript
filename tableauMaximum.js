function tableauMaximum(tab) {
    let max = tab[0];

    for (let i = 1; i < tab.length; i++) {
        if (tab[i] > max) {
            max = tab[i];
        }
    }

    return max;
}

let nombres = [4, 9, 2, 7, 12, 3];

console.log(tableauMaximum(nombres)); 