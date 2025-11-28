function tableauMinimum(tab) {
    let min = tab[0];

    for (let i = 1; i < tab.length; i++) {
        if (tab[i] < min) {
            min = tab[i];
        }
    }

    return min;
}

let nombres = [4, 9, 2, 7, 12, 3];

console.log(tableauMinimum(nombres)); 