console.log("===== TRABALHO TF03 - OBJETOS E JSON =====\n");
const aluno = {
    nome: "Maximus",
    sobrenome: "Ponciano",
    idade: 21,
    habilidades: ["JavaScrpit", "Cypress", "Node.Js"]
};

console.log(aluno);

console.log("\nIterando propriedades do objeto:\n");

for ( b in aluno){
    console.log(b,':',aluno[b]);
};
console.log("\nIterando habilidades dentro do objeto:\n");

for ( a of aluno.habilidades){
    console.log('Habilidades:', a);
};

console.log("\nComparação entre tipos de referência:\n");

const obj1 = { linguagem: "JavaScript" };
const obj2 = { linguagem: "JavaScript" };
console.log(obj1 === obj2);

console.log("\nCopia por referencia e copia por  Spread Operator:\n");

const copia = aluno;
copia.nome = "Pedro";

console.log(copia.nome);

const copia2 = {...aluno};
copia2.nome = "Luana";

console.log("Nome da referencia:", copia.nome,"\nNome da copia:", copia2.nome);

console.log("\n Objeto em JSON:\N");
const alunoJson = JSON.stringify(aluno);
console.log(alunoJson);