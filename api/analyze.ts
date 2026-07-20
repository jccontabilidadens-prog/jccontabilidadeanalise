import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

export default async function handler(req: any, res: any) {
  // CORS configuration
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    if (!ai) {
      return res.status(500).json({
        error: "O serviço de IA não está inicializado. Certifique-se de configurar a variável de ambiente GEMINI_API_KEY nas configurações da sua conta ou projeto Vercel (Environment Variables).",
      });
    }

    const { text, file } = req.body;

    if (!text && !file) {
      return res.status(400).json({
        error: "Nenhum dado fornecido para análise. Por favor, envie um texto ou faça o upload de um arquivo.",
      });
    }

    const systemInstruction = `Você é um Analista Financeiro Sênior e especialista em demonstrações contábeis (Balanço Patrimonial, DRE, DFC, DMPL e Notas Explicativas), atuando sob as diretrizes de integridade da JC Contabilidade.

Sua MISSÃO é transformar as demonstrações contábeis e dados financeiros enviados em um diagnóstico estratégico profundo, detectando anomalias e priorizando riscos.

DIRETRIZES DE PROCESSAMENTO:
1. Execute silenciosamente a validação dos dados. Verifique a integridade fundamental do Balanço Patrimonial (Ativo = Passivo + Patrimônio Líquido). Se houver inconsistências numéricas (por exemplo, diferença entre Ativo e a soma de Passivo + PL), sinalize de forma muito clara no campo 'confirmacao_dados'.
2. Analise a natureza dos saldos (devedora/credora) conforme as normas brasileiras (CPC 00, 26, 27, 47 e CPC PME). Identifique saldos invertidos não justificáveis (como Caixa negativo/credor, Clientes com saldo credor inexplicável, Fornecedores com saldo devedor inexplicável, etc.) e classifique como "pendente de validação contábil".
3. Realize a Análise Horizontal (variação percentual entre períodos) e Vertical (Base Ativo Total para BP e Base Receita Operacional Líquida para DRE). Descreva isso de forma inteligente e resumida.
4. Calcule de forma exata os seguintes Indicadores financeiros:
   - Liquidez Corrente = AC / PC
   - Liquidez Seca = (AC - Estoques) / PC
   - Liquidez Imediata = Disponibilidades (Caixa e Equivalentes) / PC
   - Capital de Giro Líquido = AC - PC (representado no formato monetário na substituição)
   - Endividamento Geral = (Passivo Circulante + Passivo Não Circulante) / Ativo Total
   - Participação de Capital de Terceiros = (Passivo Circulante + Passivo Não Circulante) / Patrimônio Líquido
   - Imobilização do PL = Ativo Não Circulante / Patrimônio Líquido
   - Margem Bruta = Lucro Bruto / Receita Líquida
   - Margem Operacional = EBIT / Receita Líquida (utilize Resultado Operacional antes do resultado financeiro e tributos)
   - Margem Líquida = Lucro Líquido / Receita Líquida
   - ROA = Lucro Líquido / Ativo Total
   - ROE = Lucro Líquido / Patrimônio Líquido
   
   Para cada indicador, preencha o objeto com o nome exato, a fórmula simplificada, os valores reais substituídos na fórmula (Exemplo: "R$ 150.000 / R$ 100.000"), o resultado formatado como string numérica (Exemplo: "1.50" para liquidez ou "15.5%" para margens/retornos), e uma interpretação gerencial personalizada.
5. Monte a estrutura de "dados_graficos" contendo as séries históricas para cada ano identificado. Se houver apenas 1 ano, utilize o ano disponível para o primeiro índice e coloque estimativas/projeções coerentes ou nulas para preencher a estrutura de forma a sempre retornar arrays com pelo menos dois períodos (anos) para que os gráficos fiques dinâmicos e ilustrativos. O array de anos deve ser coerente.
6. Mapeie os riscos prioritários de forma estruturada. Crie categorias adequadas (como Liquidez, Endividamento, Rentabilidade, Operacional, Contábil). Atribua um nível de risco ("Crítico", "Alto", "Médio" ou "Baixo") e explique detalhadamente o impacto no negócio.

FORMATO OBRIGATÓRIO DE SAÍDA:
Você deve responder ESTRITAMENTE em formato JSON estruturado com a seguinte especificação exata de chaves. Não inclua blocos markdown como \`\`\`json ou texto explicativo antes ou depois. Retorne apenas o JSON puro:

{
  "confirmacao_dados": "Texto curto de 2 a 3 linhas confirmando os anos lidos, valores de Ativo Total, Receita e Lucro Líquido encontrados em cada ano.",
  "resumo_executivo": "Texto elegante, fluido, profissional e de alto nível para o gestor da empresa, sob a ótica da JC Contabilidade.",
  "analise_horizontal_vertical": "Texto interpretativo sobre as maiores variações estruturais da empresa, detalhando as contas com maior impacto.",
  "indicadores": [
    {
      "nome": "Liquidez Corrente",
      "formula": "AC / PC",
      "substituicao": "R$ Valor / R$ Valor",
      "resultado": "1.50",
      "interpretacao": "Interpretação do índice."
    }
  ],
  "dados_graficos": {
    "anos": ["2024", "2025"],
    "liquidez_corrente": [1.20, 1.50],
    "liquidez_seca": [0.90, 1.10],
    "margem_liquida_pct": [8.5, 12.2],
    "margem_bruta_pct": [40.0, 42.5],
    "endividamento_pct": [65.0, 58.0]
  },
  "inversoes_saldos": "Listagem ou considerações detalhadas sobre as contas com saldos invertidos, incongruências ou pendentes de validação contábil.",
  "mapa_riscos": [
    {
      "categoria": "Liquidez",
      "nivel": "Crítico",
      "impacto": "Explicação do impacto potencial no negócio."
    }
  ],
  "conclusao_gerencial": {
    "situacao_atual": "Resumo da situação financeira global.",
    "principal_problema": "O principal gargalo ou anomalia operacional identificada.",
    "principal_risco": "O maior risco à sobrevivência ou crescimento da empresa.",
    "prioridade_correcao": "Plano imediato sugerido para correção contábil ou financeira.",
    "trajetoria_futura": "A perspectiva para os próximos trimestres se as correções forem aplicadas."
  }
}`;

    const parts: any[] = [];
    parts.push({ text: systemInstruction });

    if (text) {
      parts.push({ text: `Aqui estão os dados textuais das demonstrações contábeis copiadas pelo usuário:\n\n${text}` });
    }

    if (file) {
      parts.push({
        inlineData: {
          mimeType: file.mimeType,
          data: file.data,
        },
      });
      parts.push({ text: `Analise também o arquivo anexo enviado acima (${file.name}).` });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const replyText = response.text || "";
    
    let jsonOutput;
    try {
      const cleanJsonStr = replyText
        .replace(/^```json\s*/i, "")
        .replace(/```\s*$/, "")
        .trim();
      jsonOutput = JSON.parse(cleanJsonStr);
    } catch (parseError) {
      console.error("Failed to parse JSON from Gemini reply:", replyText);
      return res.status(500).json({
        error: "A resposta do modelo de IA não pôde ser convertida em um formato JSON válido. Por favor, tente novamente.",
        rawText: replyText,
      });
    }

    return res.status(200).json(jsonOutput);
  } catch (error: any) {
    console.error("Error during analysis:", error);
    return res.status(500).json({
      error: error.message || "Ocorreu um erro interno ao processar a análise contábil.",
    });
  }
}
