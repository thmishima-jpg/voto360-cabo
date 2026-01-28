/**
 * VOTO360 - AI AGENT CONFIG - APP CABO ELEITORAL
  * INPI BRASIL - Registro de Propriedade Intelectual
   * Autor: Thiago Mishima | Data: 2026-01-28
    */

const VOTO360_CABO_AI_CONFIG = {
      agent: {
                id: "voto360-cabo-ai",
                name: "VOTO360-CABO-AI",
                version: "1.0.0",
                type: "Field Agent",
                author: "Thiago Mishima",
                copyright: "2026 VOTO360"
      },
      model: {
                recommended: "claude-3-5-haiku-20241022",
                provider: "Anthropic",
                justification: "Velocidade e custo para campo"
      },
      tools: ["classificar_eleitor", "sugerir_abordagem", "registrar_demanda"],
      classifications: {
                APOIADOR_CONFIRMADO: { code: "AC", color: "#22c55e" },
                APOIADOR_PROVAVEL: { code: "AP", color: "#84cc16" },
                INDECISO: { code: "IN", color: "#f59e0b" },
                OPOSICAO_LEVE: { code: "OL", color: "#f97316" },
                OPOSICAO_FORTE: { code: "OF", color: "#ef4444" }
      }
};

module.exports = VOTO360_CABO_AI_CONFIG;// Test content
