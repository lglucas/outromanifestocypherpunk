// Anexo C (lançamento + liberação em 22/05/2028) — PT. Sprint D3 (licença D-034/D-035).
export const download = {
  title: 'Livre em 22/05/2028 | O Outro Manifesto Cypherpunk',
  description:
    'O livro fica livre em 22/05/2028, em PDF e EPUB, sob CC BY-SA 4.0. Até lá, está na Amazon. Deixe seu e-mail e receba o aviso.',
  tag: 'Anexo C · liberação',
  h2a: 'A ',
  h2b: 'LIBERAÇÃO',
  h3: 'Desclassificação programada',
  // HTML inline simples (<strong>)
  introHtml:
    'Por enquanto, o documento é <strong>© todos os direitos reservados</strong>. Sai primeiro na <strong>Amazon</strong>, em <strong>31 de dezembro de 2026</strong>. Em <strong>22 de maio de 2028</strong> — o Bitcoin Pizza Day — vira livre de verdade: <strong>PDF e EPUB sob CC BY-SA 4.0</strong>, pra copiar, estudar e redistribuir. Deixe um canal de contato e seja avisado nas duas datas: o lançamento e a liberação.',
  // A partir do lançamento.
  introLaunchedHtml:
    'O documento é <strong>© todos os direitos reservados</strong> e já está na <strong>Amazon</strong>. Em <strong>22 de maio de 2028</strong> — o Bitcoin Pizza Day — vira livre de verdade: <strong>PDF e EPUB sob CC BY-SA 4.0</strong>, pra copiar, estudar e redistribuir. Deixe um canal de contato e seja avisado no dia da liberação.',
  placeholder: 'seu-email@dominio.cifrado',
  emailAria: 'seu e-mail',
  button: 'Quero ser avisado',
  privacyLine:
    'Guardamos o teu e-mail, o idioma da página e a data do teu aceite, no nosso servidor. Não vendemos, não inferimos, não entregamos a ninguém. (Sim — a ironia não passou despercebida.)',
  lock: { label: 'Tranca de tempo · 22 de maio de', digit: ['girar a dezena do ano', 'girar a unidade do ano'],
    notes: { now: 'Abre em {n} dias. A data não foi escolhida por acaso.', born: 'Estalo. Isto destrancou outra coisa.', near: 'Perto. Nesse ano a moeda já existia, mas ninguém tinha comprado nada com ela.', locked: 'Nada. Ainda trancado.', late: 'Nesse ano ele já vai estar livre.' } },
  meter: { typed: 'Você digitou {n} caracteres. Enviados: 0.', sending: 'Enviando agora, porque você mandou.', sent: 'Enviado: 1 e-mail.', lost: 'Saiu daqui, mas não foi guardado.' },
  inside: { open: 'ver o que o botão envia', note: 'É isto que sai do seu navegador, e nada mais. O servidor acrescenta a data e o texto do aceite.' },
  daysLeft: 'faltam {n} dias',
  freeStamp: 'Livre em 22/05/2028',
  okLaunched: '► CANAL REGISTRADO. VOCÊ SERÁ AVISADO NO DIA DA LIBERAÇÃO. NENHUM DADO INFERIDO.',
  hintA: '© todos os direitos reservados · CC BY-SA 4.0 em 22/05/2028 · ',
  hintB: "don't trust, verify",
  leadName: 'leitor (liberação)',
  msg: {
    invalid: '✕ ENDEREÇO INVÁLIDO — TENTE NOVAMENTE.',
    processing: '► PROCESSANDO...',
    ok: '► CANAL REGISTRADO. VOCÊ SERÁ AVISADO NAS DUAS DATAS: O LANÇAMENTO E A LIBERAÇÃO. NENHUM DADO INFERIDO.',
    fail: '✕ FALHA NO REGISTRO. SEU E-MAIL NÃO FOI GUARDADO — TENTE DE NOVO.',
  },
};

export type DownloadContent = typeof download;
