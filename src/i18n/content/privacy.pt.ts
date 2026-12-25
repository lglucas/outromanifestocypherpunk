// Política de privacidade — PT. Sprint D3 (licença D-034/D-035 + cookie de idioma). Itens em HTML inline.
export const privacy = {
  title: 'Privacidade do site | O Outro Manifesto Cypherpunk',
  description:
    'O que o site do livro coleta (e-mail e estatística anônima), por quê e como pedir a exclusão. O "Não me rastreie" do seu navegador é respeitado.',
  tag: 'Anexo · dever legal',
  h2a: 'PRIVACIDADE ',
  h2b: '(de verdade)',
  docsub:
    'Um livro sobre vigilância não pode ser leviano com os teus dados. Então aqui vai, sem juridiquês de fachada: exatamente o que coletamos, por quê, e como sair.',
  sections: [
    {
      h: 'O que coletamos',
      items: [
        '<strong>Teu e-mail e nome</strong>, se você os der no terminal ou no formulário de aviso. Guardados no nosso <strong>Listmonk</strong> (servidor próprio), com o teu consentimento explícito, a data dele e o idioma em que você se cadastrou (pt/en). No terminal, dá para entrar sem informar nada.',
        '<strong>Estatísticas de acesso anônimas</strong>, via <strong>Umami self-hosted</strong> (no nosso servidor) — sem cookies, sem te identificar, sem guardar teu IP nem teu User-Agent crus. Só números agregados (páginas vistas, país, referência e quais links e botões são clicados, nunca o que você digita).',
        '<strong>Downloads:</strong> quando um arquivo é baixado daqui, o servidor soma um na conta daquele dia. Fica gravado só isto: o dia, o arquivo e o total. Nada sobre quem baixou.',
        '<strong>O que o terminal e a ficha do dossiê te mostram</strong> (IP, cidade aproximada, operadora, dispositivo) <strong>não é gravado no servidor</strong>: sai da tua conexão e do teu navegador na hora, aparece só para você e some quando você fecha a aba. A ficha se preenche mesmo que você não tenha dito nada no terminal. A demonstração é o ponto; a coleta não.',
        '<strong>Palavra-passe errada:</strong> se você errar uma palavra-passe neste site, o servidor segura teu IP só na memória, por dez minutos, para barrar quem tenta adivinhar. Depois apaga.',
        '<strong>As ruas da "captura automática"</strong> são câmeras oficiais de Londres, com vídeo gravado há minutos. Quem busca o vídeo é o nosso servidor: teu IP não chega a eles. A marcação verde roda só no teu navegador, segue movimento e não identifica ninguém. Os rostos foram criados por IA. A tua câmera nunca é pedida.',
        '<strong>Dois cookies funcionais</strong>, sem rastreio: <code>livro_entered</code> (lembra que você já passou pelo terminal) e <code>lang</code> (lembra o idioma que você escolheu no seletor). Se você usar o botão "congelar vigilância", a escolha fica guardada só no teu navegador (<code>livro_frozen</code>). As relíquias que você achar também ficam só no navegador (<code>livro_reliquias</code>). O idioma do teu navegador é lido só para escolher a versão PT ou EN da página — não é guardado.',
      ],
    },
    {
      h: 'Por quê',
      items: [
        'E-mail: te avisar do lançamento do livro na Amazon e da liberação gratuita (PDF/EPUB, CC BY-SA 4.0) em 22/05/2028.',
        'Estatísticas: entender quantas pessoas chegam, por onde, e o que é clicado e baixado — nada além disso.',
      ],
    },
    {
      h: 'Retenção e teus direitos',
      items: [
        'Teu e-mail fica até você <strong>descadastrar</strong> (link em todo e-mail que enviarmos).',
        'Quer ver, corrigir ou <strong>apagar</strong> teus dados? Escreva pra <a href="mailto:contato@lucasgalvao.com.br">contato@lucasgalvao.com.br</a> — a gente resolve.',
        'Não vendemos, não alugamos, não entregamos teus dados a ninguém. (Sim, a ironia de um livro sobre isso prometer isso não passou despercebida.)',
      ],
    },
  ],
  dntH: '"Não me rastreie"',
  dntHtml:
    'Se o teu navegador manda o sinal <em>Do Not Track</em>, o nosso analytics <strong>respeita</strong> e não te conta: nem visita, nem clique, nem download. Aqui ele funciona. O livro é justamente sobre por que essa caixinha quase nunca te protege em todo o resto da internet.',
  foot: 'Licença do livro: © todos os direitos reservados; CC BY-SA 4.0 a partir de 22/05/2028. Última atualização: dezembro/2026.',
  hintA: "don't trust, ",
  hintB: 'verify',
};

export type PrivacyContent = typeof privacy;
