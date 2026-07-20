export interface Indicator {
  nome: string;
  formula: string;
  substituicao: string;
  resultado: string;
  interpretacao: string;
}

export interface ChartData {
  anos: string[];
  liquidez_corrente: number[];
  liquidez_seca: number[];
  margem_liquida_pct: number[];
  margem_bruta_pct: number[];
  endividamento_pct: number[];
}

export interface RiskMapItem {
  categoria: string;
  nivel: string; // "Crítico" | "Alto" | "Médio" | "Baixo"
  impacto: string;
}

export interface ExecutiveConclusion {
  situacao_atual: string;
  principal_problema: string;
  principal_risco: string;
  prioridade_correcao: string;
  trajetoria_futura: string;
}

export interface AnalysisResponse {
  confirmacao_dados: string;
  resumo_executivo: string;
  analise_horizontal_vertical: string;
  indicadores: Indicator[];
  dados_graficos: ChartData;
  inversoes_saldos: string;
  mapa_riscos: RiskMapItem[];
  conclusao_gerencial: ExecutiveConclusion;
}
