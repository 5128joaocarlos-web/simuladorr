const dados = [{
    "orgao": "Polícia Civil",
    "data": "01/01/2024",
    "valor": 5500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "02/01/2024",
    "valor": 6000.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Polícia Militar",
    "data": "03/01/2024",
    "valor": 4500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Corpo de Bombeiros",
    "data": "04/01/2024",
    "valor": 7000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Guarda Municipal",
    "data": "05/01/2024",
    "valor": 3500.00,
    "status": "falha",
    "motivo": "Documentação incompleta"
  },
  {
    "orgao": "Receita Federal",
    "data": "06/01/2024",
    "valor": 8000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ministério Público",
    "data": "07/01/2024",
    "valor": 9000.00,
    "status": "falha",
    "motivo": "Erro no sistema"
  },
  {
    "orgao": "Defesa Civil",
    "data": "08/01/2024",
    "valor": 4000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Detran",
    "data": "09/01/2024",
    "valor": 5000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Federal",
    "data": "10/01/2024",
    "valor": 6500.00,
    "status": "falha",
    "motivo": "Falta de recursos"
  },
  {
    "orgao": "Ibama",
    "data": "11/01/2024",
    "valor": 5500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Anvisa",
    "data": "12/01/2024",
    "valor": 6000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Inmetro",
    "data": "13/01/2024",
    "valor": 3000.00,
    "status": "falha",
    "motivo": "Dados incorretos"
  },
  {
    "orgao": "Cetesb",
    "data": "14/01/2024",
    "valor": 7000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Susep",
    "data": "15/01/2024",
    "valor": 8000.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Polícia Civil",
    "data": "16/01/2024",
    "valor": 5200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "17/01/2024",
    "valor": 6100.00,
    "status": "falha",
    "motivo": "Erro humano"
  },
  {
    "orgao": "Polícia Militar",
    "data": "18/01/2024",
    "valor": 4600.00,
    "status": "sucesso"
  },
  {
    "orgao": "Corpo de Bombeiros",
    "data": "19/01/2024",
    "valor": 7100.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "01/01/2024",
    "valor": 6200.00,
    "status": "falha",
    "motivo": "Erro humano"
  },
  {
    "orgao": "Polícia Militar",
    "data": "02/01/2024",
    "valor": 4700.00,
    "status": "sucesso"
  },
  {
    "orgao": "Corpo de Bombeiros",
    "data": "03/01/2024",
    "valor": 7200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Guarda Municipal",
    "data": "04/01/2024",
    "valor": 3700.00,
    "status": "falha",
    "motivo": "Sistema fora do ar"
  },
  {
    "orgao": "Receita Federal",
    "data": "05/01/2024",
    "valor": 8200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ministério Público",
    "data": "06/01/2024",
    "valor": 9200.00,
    "status": "falha",
    "motivo": "Recursos insuficientes"
  },
  {
    "orgao": "Defesa Civil",
    "data": "07/01/2024",
    "valor": 4200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Detran",
    "data": "08/01/2024",
    "valor": 5200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Guarda Municipal",
    "data": "20/01/2024",
    "valor": 3600.00,
    "status": "falha",
    "motivo": "Sistema fora do ar"
  },
  {
    "orgao": "Receita Federal",
    "data": "21/01/2024",
    "valor": 8100.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ministério Público",
    "data": "22/01/2024",
    "valor": 9100.00,
    "status": "falha",
    "motivo": "Recursos insuficientes"
  },
  {
    "orgao": "Defesa Civil",
    "data": "23/01/2024",
    "valor": 4100.00,
    "status": "sucesso"
  },
  {
    "orgao": "Detran",
    "data": "24/01/2024",
    "valor": 5100.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Federal",
    "data": "25/01/2024",
    "valor": 6600.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Ibama",
    "data": "26/01/2024",
    "valor": 5600.00,
    "status": "sucesso"
  },
  {
    "orgao": "Anvisa",
    "data": "27/01/2024",
    "valor": 6100.00,
    "status": "sucesso"
  },
  {
    "orgao": "Inmetro",
    "data": "28/01/2024",
    "valor": 3100.00,
    "status": "falha",
    "motivo": "Dados incorretos"
  },
  {
    "orgao": "Cetesb",
    "data": "29/01/2024",
    "valor": 7100.00,
    "status": "sucesso"
  },
  {
    "orgao": "Susep",
    "data": "30/01/2024",
    "valor": 8100.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Polícia Civil",
    "data": "31/01/2024",
    "valor": 5300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ibama",
    "data": "09/01/2024",
    "valor": 6700.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Ibama",
    "data": "10/01/2024",
    "valor": 5700.00,
    "status": "sucesso"
  },
  {
    "orgao": "Anvisa",
    "data": "11/01/2024",
    "valor": 6200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Inmetro",
    "data": "12/01/2024",
    "valor": 3200.00,
    "status": "falha",
    "motivo": "Dados incorretos"
  },
  {
    "orgao": "Cetesb",
    "data": "13/01/2024",
    "valor": 7200.00,
    "status": "sucesso"
  },
  {
    "orgao": "Susep",
    "data": "14/01/2024",
    "valor": 8200.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Polícia Civil",
    "data": "15/01/2024",
    "valor": 5400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "16/01/2024",
    "valor": 6300.00,
    "status": "falha",
    "motivo": "Erro humano"
  },
  {
    "orgao": "Polícia Militar",
    "data": "17/01/2024",
    "valor": 4800.00,
    "status": "sucesso"
  },
  {
    "orgao": "Corpo de Bombeiros",
    "data": "18/01/2024",
    "valor": 7300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Guarda Municipal",
    "data": "19/01/2024",
    "valor": 3800.00,
    "status": "falha",
    "motivo": "Sistema fora do ar"
  },
  {
    "orgao": "Receita Federal",
    "data": "20/01/2024",
    "valor": 8300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ministério Público",
    "data": "21/01/2024",
    "valor": 9300.00,
    "status": "falha",
    "motivo": "Recursos insuficientes"
  },
  {
    "orgao": "Defesa Civil",
    "data": "22/01/2024",
    "valor": 4300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Detran",
    "data": "23/01/2024",
    "valor": 5300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Federal",
    "data": "24/01/2024",
    "valor": 6800.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Ibama",
    "data": "25/01/2024",
    "valor": 5800.00,
    "status": "sucesso"
  },
  {
    "orgao": "Anvisa",
    "data": "26/01/2024",
    "valor": 6300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Inmetro",
    "data": "27/01/2024",
    "valor": 3300.00,
    "status": "falha",
    "motivo": "Dados incorretos"
  },
  {
    "orgao": "Cetesb",
    "data": "28/01/2024",
    "valor": 7300.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Civil",
    "data": "30/01/2024",
    "valor": 5500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "31/01/2024",
    "valor": 6400.00,
    "status": "falha",
    "motivo": "Erro humano"
  },
  {
    "orgao": "Polícia Militar",
    "data": "01/01/2024",
    "valor": 4900.00,
    "status": "sucesso"
  },
  {
    "orgao": "Corpo de Bombeiros",
    "data": "02/01/2024",
    "valor": 7400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Guarda Municipal",
    "data": "03/01/2024",
    "valor": 3900.00,
    "status": "falha",
    "motivo": "Sistema fora do ar"
  },
  {
    "orgao": "Receita Federal",
    "data": "04/01/2024",
    "valor": 8400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ministério Público",
    "data": "05/01/2024",
    "valor": 9400.00,
    "status": "falha",
    "motivo": "Recursos insuficientes"
  },
  {
    "orgao": "Defesa Civil",
    "data": "06/01/2024",
    "valor": 4400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Detran",
    "data": "07/01/2024",
    "valor": 5400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Federal",
    "data": "08/01/2024",
    "valor": 6900.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Ibama",
    "data": "09/01/2024",
    "valor": 5900.00,
    "status": "sucesso"
  },
  {
    "orgao": "Anvisa",
    "data": "10/01/2024",
    "valor": 6400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Inmetro",
    "data": "11/01/2024",
    "valor": 3400.00,
    "status": "falha",
    "motivo": "Dados incorretos"
  },
  {
    "orgao": "Cetesb",
    "data": "12/01/2024",
    "valor": 7400.00,
    "status": "sucesso"
  },
  {
    "orgao": "Susep",
    "data": "13/01/2024",
    "valor": 8400.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Polícia Civil",
    "data": "14/01/2024",
    "valor": 5600.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "15/01/2024",
    "valor": 6500.00,
    "status": "falha",
    "motivo": "Erro humano"
  },
  {
    "orgao": "Polícia Militar",
    "data": "16/01/2024",
    "valor": 5000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Corpo de Bombeiros",
    "data": "17/01/2024",
    "valor": 7500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Guarda Municipal",
    "data": "18/01/2024",
    "valor": 4000.00,
    "status": "falha",
    "motivo": "Sistema fora do ar"
  },
  {
    "orgao": "Receita Federal",
    "data": "19/01/2024",
    "valor": 8500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Ministério Público",
    "data": "20/01/2024",
    "valor": 9500.00,
    "status": "falha",
    "motivo": "Recursos insuficientes"
  },
  {
    "orgao": "Defesa Civil",
    "data": "21/01/2024",
    "valor": 4500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Detran",
    "data": "22/01/2024",
    "valor": 5500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Federal",
    "data": "23/01/2024",
    "valor": 7000.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Ibama",
    "data": "24/01/2024",
    "valor": 6000.00,
    "status": "sucesso"
  },
  {
    "orgao": "Anvisa",
    "data": "25/01/2024",
    "valor": 6500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Inmetro",
    "data": "26/01/2024",
    "valor": 3500.00,
    "status": "falha",
    "motivo": "Dados incorretos"
  },
  {
    "orgao": "Cetesb",
    "data": "27/01/2024",
    "valor": 7500.00,
    "status": "sucesso"
  },
  {
    "orgao": "Susep",
    "data": "28/01/2024",
    "valor": 8500.00,
    "status": "falha",
    "motivo": "Problemas técnicos"
  },
  {
    "orgao": "Polícia Civil",
    "data": "29/01/2024",
    "valor": 5700.00,
    "status": "sucesso"
  },
  {
    "orgao": "Polícia Rodoviária Federal",
    "data": "30/01/2024",
    "valor": 6600.00,
    "status": "falha",
    "motivo": "Erro humano"
  },
  {
    "orgao": "Polícia Militar",
    "data": "31/01/2024",
    "valor": 5100.00,
    "status": "sucesso"
  }
]

// Total de repasses processados
console.log("Total de repasses processados:", dados.length);


// total de repasses com falhas
const totalFalha = dados.filter(item => item.status === "falha").length;
console.log("Total de repasses fracassados:", totalFalha);

// Falhas por órgão
const falhaPorOrgao = {};

dados.forEach(item => {
  if (item.status === "falha") {
    if (!falhaPorOrgao[item.orgao]) {
      falhaPorOrgao[item.orgao] = 0;
    }
    falhaPorOrgao[item.orgao]++;
  }
});

console.log("Falhas por órgão:");
console.log(falhaPorOrgao);


// Total de falhas
const somaTotalFalha = dados
  .filter(item => item.status === "falha")
  .reduce((total, item) => total + item.valor, 0);

console.log("Soma total dos valores com falha:", somaTotalFalha);


// Valores com falha por órgão
const somaFalhaPorOrgao = {};

dados.forEach(item => {
  if (item.status === "falha") {
    if (!somaFalhaPorOrgao[item.orgao]) {
      somaFalhaPorOrgao[item.orgao] = 0;
    }
    somaFalhaPorOrgao[item.orgao] += item.valor;
  }
});

console.log("Soma dos valores com falha por órgão:");
console.log(somaFalhaPorOrgao);


// Falhas por motivo 
const falhasPorMotivo = {};

dados.forEach(item => {
  if (item.status === "falha") {
    const motivo = item.motivo || "Motivo X";

    if (!falhasPorMotivo[motivo]) {
      falhasPorMotivo[motivo] = 0;
    }
    falhasPorMotivo[motivo]++;
  }
});

console.log("Falhas por motivo:");
console.log(falhasPorMotivo);


// valores de falha por motivo
const valorFalhasPorMotivo = {};

dados.forEach(item => {
  if (item.status === "falha") {
    const motivo = item.motivo || "Motivo X";

    if (!valorFalhasPorMotivo[motivo]) {
      valorFalhasPorMotivo[motivo] = 0;
    }
    valorFalhasPorMotivo[motivo] += item.valor;
  }
});

console.log("Valor total dos repasses com falha por motivo:");
console.log(valorFalhasPorMotivo);


// Valor de falhas por orgao
const valorFalhasPorOrgao = {};

dados.forEach(item => {
  if (item.status === "falha") {
    if (!valorFalhasPorOrgao[item.orgao]) {
      valorFalhasPorOrgao[item.orgao] = 0;
    }
    valorFalhasPorOrgao[item.orgao] += item.valor;
  }
});

console.log("Valor total dos repasses com falha por órgão:");
console.log(valorFalhasPorOrgao);


// Maior e menor repasse
const maiorRepasse = dados.reduce((max, item) =>
  item.valor > max.valor ? item : max
);

const menorRepasse = dados.reduce((min, item) =>
  item.valor < min.valor ? item : min
);

console.log("Detalhes do repasse com MAIOR valor:");
console.log(maiorRepasse);

console.log("Detalhes do repasse com MENOR valor:");
console.log(menorRepasse);


// repasses por dia e dia com mais repasses
const repassesPorDia = {};

dados.forEach(item => {
  const data = item.data;

  if (!repassesPorDia[data]) {
    repassesPorDia[data] = 0;
  }

  repassesPorDia[data]++;
});

let diaComMaisRepasses = null;
let maiorQuantidadeDia = 0;

for (const data in repassesPorDia) {
  if (repassesPorDia[data] > maiorQuantidadeDia) {
    maiorQuantidadeDia = repassesPorDia[data];
    diaComMaisRepasses = data;
  }
}

console.log("Dia com mais repasses:", diaComMaisRepasses);


// Orgão com mais repasses
const repassesPorOrgao = {};

dados.forEach(item => {
  repassesPorOrgao[item.orgao] = (repassesPorOrgao[item.orgao] || 0) + 1;
});

let orgaoMaisRepasses = null;
let maxRepasses = 0;

for (const orgao in repassesPorOrgao) {
  if (repassesPorOrgao[orgao] > maxRepasses) {
    maxRepasses = repassesPorOrgao[orgao];
    orgaoMaisRepasses = orgao;
  }
}

console.log("Órgão com mais repasses:", orgaoMaisRepasses, "(", maxRepasses, ")");


// orgão com mais falhas
const falhasAgrupadasPorOrgao = {};

dados.forEach(item => {
  if (item.status === "falha") {
    falhasAgrupadasPorOrgao[item.orgao] =
      (falhasAgrupadasPorOrgao[item.orgao] || 0) + 1;
  }
});

let orgaoMaisFalhas = null;
let maxFalhas = 0;

for (const orgao in falhasAgrupadasPorOrgao) {
  if (falhasAgrupadasPorOrgao[orgao] > maxFalhas) {
    maxFalhas = falhasAgrupadasPorOrgao[orgao];
    orgaoMaisFalhas = orgao;
  }
}

console.log("Órgão com mais repasses falhados:", orgaoMaisFalhas, "(", maxFalhas, ")");


// falha mais comun
const contadorMotivos = {};

dados.forEach(item => {
  if (item.status === "falha") {
    const motivo = item.motivo || "Motivo X";
    contadorMotivos[motivo] = (contadorMotivos[motivo] || 0) + 1;
  }
});

let motivoMaisComum = null;
let maiorQtdMotivos = 0;

for (const motivo in contadorMotivos) {
  if (contadorMotivos[motivo] > maiorQtdMotivos) {
    maiorQtdMotivos = contadorMotivos[motivo];
    motivoMaisComum = motivo;
  }
}

console.log("Motivo de falha mais comum:", motivoMaisComum, "(", maiorQtdMotivos, ")");


// Repasses com Sucesso
const totalSucesso = dados.filter(item => item.status === "sucesso").length;
console.log("Total de repasses com sucesso:", totalSucesso);

// Sucessos por órgão
const sucessoPorOrgao = {};

dados.forEach(item => {
  if (item.status === "sucesso") {
    if (!sucessoPorOrgao[item.orgao]) {
      sucessoPorOrgao[item.orgao] = 0;
    }
    sucessoPorOrgao[item.orgao]++;
  }
});

console.log("Total de repasses com sucesso por órgão:");
console.log(sucessoPorOrgao);

// Valor total de sucesso por órgão
const valorSucessoPorOrgao = {};

dados.forEach(item => {
  if (item.status === "sucesso") {
    if (!valorSucessoPorOrgao[item.orgao]) {
      valorSucessoPorOrgao[item.orgao] = 0;
    }
    valorSucessoPorOrgao[item.orgao] += item.valor;
  }
});

console.log("Valor total de repasses bem-sucedidos por órgão:");
console.log(valorSucessoPorOrgao);


// Órgão com mais sucessos
let orgaoMaisSucessos = null;
let maxSucessos = 0;

for (const orgao in sucessoPorOrgao) {
  if (sucessoPorOrgao[orgao] > maxSucessos) {
    maxSucessos = sucessoPorOrgao[orgao];
    orgaoMaisSucessos = orgao;
  }
}

console.log("Órgão com mais repasses bem-sucedidos:", orgaoMaisSucessos, "(", maxSucessos, ")");


// LEMBRAR DE COLOCAR EM ORDEM DEPOIS