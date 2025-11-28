function mettreMajuscule(phrase) {
  
  return phrase.toLowerCase().replace(
    /\b\w/g, 
    (caractere) => caractere.toUpperCase() 
  );
}

console.log(mettreMajuscule("bienvenu dans le developpement web chez gomycode"))