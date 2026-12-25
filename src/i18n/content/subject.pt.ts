// Ficha do sujeito (home) — PT. Sprint D3.
export const subject = {
  subject: 'SUJEITO',
  placeholder: 'SUJEITO Nº 0001',
  you: '"você"',
  location: 'LOCALIZAÇÃO ESTIMADA',
  carrier: 'OPERADORA / NÓ DE SAÍDA',
  device: 'DISPOSITIVO',
  ip: 'ENDEREÇO IP',
  prediction: 'PREDIÇÃO COMPORTAMENTAL',
  predictionValue: 'CUMPRIRÁ OS TERMOS SEM LER',
  from: { net: 'veio da sua conexão', browser: 'veio do seu navegador' },
  confidence: 'confiança da predição',
  review: 'EM REAVALIAÇÃO',
  source: 'Isto veio sozinho do seu navegador e da sua conexão. Não fica gravado aqui.',
  mugCap: 'captura automática · sem consentimento',
  capture: {
    matching: 'COMPARANDO ROSTOS',
    none: 'NENHUMA CORRESPONDÊNCIA',
    noneNote: 'estes rostos não existem',
    searching: 'PROCURANDO NAS RUAS',
    local: 'hora local',
  },
  captureNote: 'Rostos criados por IA. As ruas são reais, gravadas há minutos. A marcação segue movimento e não identifica ninguém. Sua câmera não foi ligada.',
  scoresHint: 'por que esta nota?',
  scores: [
    { kind: 'index', lbl: 'Índice de comportamento', val: '7/10', steps: ['0/10', '1/10', '2/10', '3/10', '4/10', '5/10', '6/10', '7/10'], cells: 10, on: 7, note: 'tendência: recusa precoce', danger: false,
      why: 'Mede quanto de você já dá para prever. Em 2015, um estudo mostrou que um modelo com 300 curtidas do Facebook conhecia a personalidade da pessoa melhor que o cônjuge. Isso foi antes da IA generativa. Os 3 pontos que faltam são o que você ainda não entregou.', src: 'Capítulo 1' },
    { kind: 'risk', lbl: 'Nível de risco', val: 'ESCALANDO', steps: ['BAIXO', 'MODERADO', 'ALTO', 'ESCALANDO'], cells: 5, on: 5, note: 'leitura em progresso', danger: true,
      why: 'O risco aqui é você. Para quem vigia, perigoso é quem entende como funciona, e por isso esta barra sobe enquanto você lê. Do lado de cá, o risco é outro: a apatia não é o efeito colateral do sistema, é o produto.', src: 'Conclusão' },
    { kind: 'class', lbl: 'Classe de privacidade', val: 'ANORMAL', steps: ['NORMAL', 'ATÍPICA', 'ANORMAL'], cells: 4, on: 4, note: 'demanda monitoramento', danger: false,
      why: 'Virou anormal querer privacidade. Ninguém precisou tomá-la à força: foi entregue no balcão, em troca de uma fila mais curta e de uma autorização clicada sem ler. Neste arquivo, "anormal" é elogio.', src: 'Capítulo 5' },
  ],
  scoresNote: 'As notas são encenação. O que elas descrevem, não.',
  analystTag: 'Observação do analista',
  // HTML inline permitido (<strong>)
  analystNote:
    'O sujeito apresenta sintomas precoces de <span class="fica">recusa</span>. Recomenda-se monitoramento contínuo via interface amigável: tende a aceitar termos que não lê, e a coleta permanece <span class="fica">autorizada por padrão</span>. Caso conclua a leitura desta obra, reclassificar como <strong>não-cooperativo</strong> e reavaliar a predição "CUMPRIRÁ".',
};

export type SubjectContent = typeof subject;
