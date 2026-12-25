// Anexo A (o livro) — PT. Sprint D3.
export const book = {
  title: 'ANEXO A · O DOCUMENTO',
  description:
    'O documento: 7 capítulos + conclusão + manifesto sobre como criptografia, blockchain e IA viraram vigilância. Leia os trechos interceptados. Na Amazon em 31/12/2026; livre (CC BY-SA 4.0) em 22/05/2028.',
  tag: 'Anexo A · evidência apreendida',
  h2a: 'O ',
  h2b: 'DOCUMENTO',
  docsub:
    'Não-ficção. 7 capítulos. A tese: a tecnologia que prometia libertar — criptografia, blockchain, IA — foi capturada por Estados e corporações e virou o braço mais eficiente de controle que já existiu. O padrão é estrutural, não acidente.',
  meta: '≈ 170 páginas · ~37 mil palavras · 7 capítulos + conclusão + manifesto · © todos os direitos reservados · CC BY-SA 4.0 em 22/05/2028',
  indexTag: 'Índice de provas',
  broken: 'não confere',
  tamper: 'adulterar a prova',
  chapters: [
    ['CAP 01', 'A internet que nunca mais foi nossa'],
    ['CAP 02', 'Privacidade: a coisa que tentaram codificar como direito'],
    ['CAP 03', 'Bitcoin: a primeira tentativa séria de devolver'],
    ['CAP 04', 'A explosão e a ressaca: cripto entre 2020 e 2024'],
    ['CAP 05', 'GDPR, LGPD e a tensão da imutabilidade'],
    ['CAP 06', 'A IA muda tudo (de novo)'],
    ['CAP 07', 'x402 e a economia dos agentes'],
    ['FECHO', 'Conclusão · voltando ao início'],
    ['FECHO', 'Manifesto · mais um manifesto cypherpunk'],
  ] as [string, string][],
  interceptTag: 'Interceptações',
  excerpts: [
    {
      tilt: 1, freq: '1.404 MHz', cap: 'CAPÍTULO 1',
      text: 'A vigilância antes era farda, fichário, escuta autorizada. Continua sendo do Estado — só que o Estado terceirizou. Quem faz o trabalho sujo agora tem interface bonita, microcopy gentil, e pede permissão antes de vasculhar. Mesmo trabalho, terceirizado e desinfetado.',
    },
    {
      tilt: 2, freq: '0.953 MHz', cap: 'CAPÍTULO 6',
      text: 'A inteligência artificial não inventou a vigilância. Herdou. […] O que muda é o tipo de leitura. Até agora, a máquina registrava o que você fazia. A partir daqui, ela deduz o que você é.',
    },
    {
      tilt: 3, freq: '2.110 MHz', cap: 'CAPÍTULO 2',
      text: 'Privacidade não é o direito de esconder uma coisa feia. É o direito de fazer merda em paz, de errar, de mudar — e, para milhões de pessoas, é o direito anterior a todos: o de continuar existindo.',
    },
  ] as { tilt: 1 | 2 | 3; freq: string; cap: string; text: string }[],
  opened: 'ROMPIDO',
  secretPage: {
    title: 'Página IV · Não consta no inventário', seal: 'SEM REGISTRO',
    text: 'Não confie no Estado. Não confie na empresa. Não confie em mim. Verifique.', link: 'Comece por mim: verifique o informante',
  },
  sampleTag: 'Amostra apreendida',
  folds: [
    {
      title: 'Página I · Capítulo 1', seal: 'SELADO',
      paras: [
        'Esse é o ponto onde este livro começa. Não em uma conspiração estatal. Não em uma falha de software. Não em um vilão isolado. No fato banal de que a maior multa de privacidade da história mudou exatamente nada — porque o problema nunca esteve em uma empresa. Estava, e segue, em uma arquitetura. Vamos chamá-la pelos nomes que ela usa.',
      ],
    },
    {
      title: 'Página II · A comodidade', seal: 'LACRADO',
      paras: [
        'Toda onda da internet entrou pela mesma porta, e a justificativa é sempre boa: defesa nacional no início, acesso à informação depois, conexão entre pessoas depois, conveniência de tudo agora.',
        'Cada onda também repetiu o mesmo padrão econômico: promete uma coisa e cobra outra. E o que cobra é sempre a mesma — atenção, perfil, preferência, padrão de comportamento. Em uma palavra, dado pessoal. Em outra, mais correta, privacidade.',
      ],
    },
    {
      title: 'Página III · Do manifesto', seal: 'CLASSIFICADO',
      paras: [
        'Este é um manifesto cansado.',
        'Eu queria ter fôlego para gritar. Tenho só as palavras, e a teimosia de ainda escrevê-las. Não escrevo de pé, com o punho erguido. Escrevo sentado, de dentro da armadilha, pequeno diante da máquina que já foi montada em volta de mim antes de eu chegar. Não há de onde apontar o dedo. Não sobrou lado de fora.',
      ],
    },
  ],
  epigraph: '"Wer sich nicht selbst befiehlt, / Bleibt immer ein Knecht."',
  epigraphCredit: '— Johann Wolfgang von Goethe · quem não comanda a si mesmo permanece sempre servo.',
  hintA: 'o documento completo sai livre em 22/05/2028 · ',
  hintLink: 'ser avisado',
};

export type BookContent = typeof book;
