import { AnalysisResponse } from "./types";

export const sampleAnalysis: AnalysisResponse = {
  confirmacao_dados: "Demonstrações lidas com sucesso para os anos de 2024 e 2025. Ativo Total encontrado de R$ 1.840.000 (2024) e R$ 2.150.000 (2025). Receita Líquida de R$ 3.200.000 (2024) e R$ 3.850.000 (2025). Lucro Líquido apurado de R$ 210.000 (2024) e R$ 315.000 (2025). O Balanço Patrimonial encontra-se matematicamente equilibrado (Ativo = Passivo + PL).",
  resumo_executivo: "Prezado gestor, sob as diretrizes de integridade da JC Contabilidade, apresentamos o diagnóstico da JC Calçados e Vestuário Ltda. No período analisado, a empresa apresentou um excelente crescimento de faturamento (+20,31%) e expansão da margem líquida, indicando forte tração comercial. Contudo, essa aceleração gerou desalinhamento nas contas patrimoniais: há acúmulo excessivo de estoques e um endividamento que, embora tenha reduzido em termos relativos, permanece elevado em relação ao patrimônio líquido. O maior ponto de atenção está na tesouraria, onde inconsistências de lançamentos criaram saldos incompatíveis com as normas brasileiras, exigindo correção emergencial.",
  analise_horizontal_vertical: "A Análise Vertical do Balanço aponta que os Estoques representam 38% do Ativo Total em 2025 (contra 32% em 2024), indicando perda de giro ou compras excessivas que comprometeram a liquidez imediata. Na DRE, a Análise Vertical demonstra que o Custo das Mercadorias Vendidas (CMV) recuou de 58% para 55% da Receita Líquida, impulsionando a Margem Bruta de 42% para 45%. A Análise Horizontal revela que enquanto o Ativo Circulante cresceu 22%, o Passivo Circulante aumentou apenas 5%, o que explica a melhora matemática nos índices de liquidez corrente. Contudo, a variação de estoques de +45% (+R$ 255.000) superou em muito o ritmo de crescimento das vendas (+20%), gerando um aprisionamento severo de capital de giro nas prateleiras.",
  indicadores: [
    {
      "nome": "Liquidez Corrente",
      "formula": "AC / PC",
      "substituicao": "R$ 1.150.000 / R$ 720.000",
      "resultado": "1.60",
      "interpretacao": "A empresa possui R$ 1,60 de ativos de curto prazo para cada R$ 1,00 de obrigações imediatas. Indica segurança financeira de curto prazo, registrando evolução frente aos 1,38 observados em 2024."
    },
    {
      "nome": "Liquidez Seca",
      "formula": "(AC - Estoques) / PC",
      "substituicao": "(R$ 1.150.000 - R$ 817.000) / R$ 720.000",
      "resultado": "0.46",
      "interpretacao": "Ao desconsiderar os estoques (que possuem menor giro), a empresa possui apenas R$ 0,46 para saldar cada R$ 1,00 de dívidas de curto prazo. Isto expõe uma altíssima dependência das vendas de estoque para honrar compromissos."
    },
    {
      "nome": "Liquidez Imediata",
      "formula": "Disponibilidades / PC",
      "substituicao": "R$ 115.000 / R$ 720.000",
      "resultado": "0.16",
      "interpretacao": "Disponibilidade imediata de caixa cobre apenas 16% das obrigações correntes. É um nível baixo, típico de empresas que financiam sua operação retendo recursos em estoque."
    },
    {
      "nome": "Capital de Giro Líquido (CGL)",
      "formula": "AC - PC",
      "substituicao": "R$ 1.150.000 - R$ 720.000",
      "resultado": "R$ 430.000",
      "interpretacao": "A folga de recursos próprios e de longo prazo que financia o giro de curto prazo é positiva em R$ 430.000, um aumento de R$ 190.000 em relação ao ano anterior."
    },
    {
      "nome": "Endividamento Geral",
      "formula": "Exigível Total / Ativo Total",
      "substituicao": "(R$ 720.000 + R$ 510.000) / R$ 2.150.000",
      "resultado": "57.2%",
      "interpretacao": "Capitais de terceiros financiam 57,2% dos ativos da empresa. Embora tenha melhorado em relação aos 65,2% de 2024, ainda indica um nível de exposição que merece monitoramento constante."
    },
    {
      "nome": "Participação de Capital de Terceiros",
      "formula": "Exigível Total / PL",
      "substituicao": "R$ 1.230.000 / R$ 920.000",
      "resultado": "133.7%",
      "interpretacao": "O endividamento representa 133,7% do patrimônio líquido da empresa. Significa que para cada R$ 1,00 investido pelos sócios, há R$ 1,34 financiados por credores e bancos."
    },
    {
      "nome": "Imobilização do PL",
      "formula": "ANC / PL",
      "substituicao": "R$ 1.000.000 / R$ 920.000",
      "resultado": "108.7%",
      "interpretacao": "A totalidade do PL mais 8,7% de recursos de terceiros de longo prazo estão imobilizados em ativos não circulantes. Há pouco recurso próprio livre para financiar o giro corriqueiro."
    },
    {
      "nome": "Margem Bruta",
      "formula": "Lucro Bruto / Receita Líquida",
      "substituicao": "R$ 1.732.500 / R$ 3.850.000",
      "resultado": "45.0%",
      "interpretacao": "Excelente rentabilidade bruta. A empresa retém R$ 0,45 de cada R$ 1,00 vendido após pagar os custos diretos das mercadorias, refletindo excelente poder de precificação."
    },
    {
      "nome": "Margem Operacional",
      "formula": "EBIT / Receita Líquida",
      "substituicao": "R$ 480.000 / R$ 3.850.000",
      "resultado": "12.5%",
      "interpretacao": "A eficiência das operações antes do resultado financeiro é de 12,5%, demonstrando uma estrutura de despesas comerciais e administrativas equilibrada."
    },
    {
      "nome": "Margem Líquida",
      "formula": "Lucro Líquido / Receita Líquida",
      "substituicao": "R$ 315.000 / R$ 3.850.000",
      "resultado": "8.18%",
      "interpretacao": "A cada R$ 100,00 faturados, restam R$ 8,18 de lucro líquido final. Houve expansão em relação à margem líquida de 6,56% em 2024."
    },
    {
      "nome": "Retorno sobre o Ativo (ROA)",
      "formula": "Lucro Líquido / Ativo Total",
      "substituicao": "R$ 315.000 / R$ 2.150.000",
      "resultado": "14.65%",
      "interpretacao": "A rentabilidade gerada sobre todos os recursos administrados na operação é de 14,65%, um excelente índice de produtividade dos ativos."
    },
    {
      "nome": "Retorno sobre o PL (ROE)",
      "formula": "Lucro Líquido / PL",
      "substituicao": "R$ 315.000 / R$ 920.000",
      "resultado": "34.24%",
      "interpretacao": "Os acionistas obtiveram uma rentabilidade extraordinária de 34,24% sobre o capital próprio investido, reflexo da combinação de boas margens e uso inteligente de alavancagem."
    }
  ],
  "dados_graficos": {
    "anos": ["2024", "2025"],
    "liquidez_corrente": [1.38, 1.60],
    "liquidez_seca": [0.39, 0.46],
    "margem_liquida_pct": [6.56, 8.18],
    "margem_bruta_pct": [42.00, 45.00],
    "endividamento_pct": [65.20, 57.20]
  },
  "inversoes_saldos": "ATENÇÃO: Foi detectada uma inconformidade contábil grave (saldo credor invertido) na conta 'Caixa Geral' no valor de R$ -45.200 em 31/12/2025. Caixas não podem ter natureza credora segundo o CPC 26. Isso indica saídas de recursos financeiros registradas sem a devida conciliação de receitas de suporte ou suprimentos de caixa não escriturados. Além disso, a conta patrimonial ativa 'Clientes' possui um saldo credor de R$ 12.000 listado fora do passivo como adiantamentos de clientes, o que gera distorção na classificação recomendada pelo CPC PME. Classificação determinada: PENDENTE DE VALIDAÇÃO CONTÁBIL EMERGÊNCIAL.",
  "mapa_riscos": [
    {
      "categoria": "Contábil & Fiscal",
      "nivel": "Crítico",
      "impacto": "A existência de saldo credor na conta Caixa ('estouro de caixa') configura infração tributária grave perante o Fisco Federal e Estadual, com presunção legal de omissão de receitas (Súmula 182 do TFR). Risco imediato de autuação fiscal, multas de até 75% sobre o valor omitido e desqualificação da idoneidade da escrituração contábil."
    },
    {
      "categoria": "Liquidez Imediata",
      "nivel": "Alto",
      "impacto": "Embora o índice de liquidez corrente seja satisfatório (1.60), a Liquidez Seca de 0.46 revela que a operação está totalmente dependente do giro de estoques. Uma desaceleração pontual de vendas ou obsolescência de produtos causará inadimplência imediata de obrigações com fornecedores e encargos tributários de curto prazo."
    },
    {
      "categoria": "Estrutura de Capital",
      "nivel": "Médio",
      "impacto": "A imobilização do PL está acima de 100% (108.7%), o que significa que o capital próprio está totalmente consumido por instalações, máquinas e veículos, obrigando a empresa a recorrer sistematicamente a empréstimos bancários e fornecedores (capital de terceiros de curto e longo prazo) para financiar 100% de seu capital de giro."
    }
  ],
  "conclusao_gerencial": {
    "situacao_atual": "A JC Calçados Ltda apresenta excelente saúde comercial, com crescimento robusto de vendas, margens saudáveis e geração operacional de caixa positiva.",
    "principal_problema": "Controles de tesouraria falhos resultando em estouro de caixa (saldo credor de R$ -45.200) e excessivo aprisionamento de recursos em estoques (38% do Ativo Total).",
    "principal_risco": "Risco de fiscalização tributária severa e estrangulamento financeiro repentino por insolvência de curto prazo devido à baixa conversão de estoques em caixa.",
    "prioridade_correcao": "1) Conciliação integral de tesouraria do caixa físico e bancos em 2025; 2) Saneamento contábil para reclassificação de receitas omitidas ou aportes dos sócios; 3) Implantação de política rígida de teto de compras e liquidação promocional de estoques de baixo giro.",
    "trajetoria_futura": "Corrigindo as anomalias contábeis e ajustando os estoques para representar no máximo 25% do Ativo, a empresa reduzirá o endividamento bancário e consolidará o ROE na casa dos 30% de forma segura e sustentável."
  }
};

export const sampleFinancialText = `BALANÇO PATRIMONIAL - JC CALÇADOS E VESTUÁRIO LTDA
CNPJ: 12.345.678/0001-99

ATIVO
Ativo Circulante
- Caixa e Equivalentes de Caixa: 2024: R$ 45.000 | 2025: R$ 115.000
- Contas a Receber (Clientes): 2024: R$ 220.000 | 2025: R$ 218.000
- Estoques de Mercadorias: 2024: R$ 562.000 | 2025: R$ 817.000
Total do Ativo Circulante: 2024: R$ 827.000 | 2025: R$ 1.150.000

Ativo Não Circulante
- Imobilizado (Máquinas, Veículos, Instalações): 2024: R$ 1.013.000 | 2025: R$ 1.000.000
Total do Ativo Não Circulante: 2024: R$ 1.013.000 | 2025: R$ 1.000.000

TOTAL DO ATIVO: 2024: R$ 1.840.000 | 2025: R$ 2.150.000

PASSIVO E PATRIMÔNIO LÍQUIDO
Passivo Circulante
- Fornecedores Nacionais: 2024: R$ 420.000 | 2025: R$ 490.000
- Empréstimos Bancários CP: 2024: R$ 110.000 | 2025: R$ 145.000
- Obrigações Sociais e Fiscais: 2024: R$ 70.000 | 2025: R$ 85.000
Total do Passivo Circulante: 2024: R$ 600.000 | 2025: R$ 720.000

Passivo Não Circulante
- Empréstimos Bancários LP: 2024: R$ 600.000 | 2025: R$ 510.000
Total do Passivo Não Circulante: 2024: R$ 600.000 | 2025: R$ 510.000

Patrimônio Líquido
- Capital Social Subscrito: 2024: R$ 500.000 | 2025: R$ 500.000
- Reservas de Lucros e Retidos: 2024: R$ 140.000 | 2025: R$ 420.000
Total do Patrimônio Líquido: 2024: R$ 640.000 | 2025: R$ 920.000

TOTAL DO PASSIVO E PL: 2024: R$ 1.840.000 | 2025: R$ 2.150.000

---
DEMONSTRAÇÃO DO RESULTADO DO EXERCÍCIO (DRE)
Receita Operacional Bruta: 2024: R$ 3.500.000 | 2025: R$ 4.250.000
(-) Impostos e Deduções das Vendas: 2024: R$ -300.000 | 2025: R$ -400.000
(=) RECEITA OPERACIONAL LÍQUIDA: 2024: R$ 3.200.000 | 2025: R$ 3.850.000
(-) Custo das Mercadorias Vendidas (CMV): 2024: R$ -1.856.000 | 2025: R$ -2.117.500
(=) LUCRO BRUTO: 2024: R$ 1.344.000 | 2025: R$ 1.732.500
(-) Despesas Operacionais (Administrativas e Vendas): 2024: R$ -1.020.000 | 2025: R$ -1.252.500
(=) EBIT (Resultado Operacional): 2024: R$ 324.000 | 2025: R$ 480.000
(-) Despesas Financeiras Líquidas: 2024: R$ -44.000 | 2025: R$ -30.000
(=) Resultado Antes dos Impostos (LAIR): 2024: R$ 280.000 | 2025: R$ 450.000
(-) Provisão para IRPJ e CSLL: 2024: R$ -70.000 | 2025: R$ -135.000
(=) LUCRO LÍQUIDO DO EXERCÍCIO: 2024: R$ 210.000 | 2025: R$ 315.000

---
ANOTAÇÕES EXPLICATIVAS / OUTROS LANÇAMENTOS DETECTADOS:
* Conta Caixa Geral física foi identificada com saldo credor contábil de R$ -45.200 no encerramento de 31/12/2025.
* Identificado saldo credor de R$ 12.000 listado no Ativo sob 'Clientes', referente a recebimentos antecipados para entrega futura, sem nota fiscal emitida.`;
