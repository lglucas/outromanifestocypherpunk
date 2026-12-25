// As oito relíquias escondidas: nome, pista e o que cada uma conta. Citações conferidas no manuscrito.
import type { Lang, RouteKey } from '../routes';
import type { RelicId } from '../../features/relics/store';
interface Relic { page: RouteKey; name: string; hint: string; text: string }
interface RelicTexts {
  open: string; title: string; lead: string; found: string; close: string; missing: string; here: string; all: string; allLead: string; items: Record<RelicId, Relic>;
}
export const relics: Record<Lang, RelicTexts> = {
  pt: {
    open: 'relíquias', title: 'Relíquias', found: 'Relíquia encontrada', close: 'Fechar', missing: 'não encontrada', here: 'nesta página',
    lead: 'São oito, duas em cada anexo. A lista do que você achou fica só neste navegador.',
    all: 'As oito estão com você',
    allLead: 'Falta uma porta. Ela está no fim de todas as páginas, na frase que diz que não há saída. Insista nela. Mas porta não é chave: a palavra que abre, só alguém pode te dar.',
    items: {
      cidadao: { page: 'home', name: 'A palavra devolvida', hint: 'Riscaram uma palavra sua. Insista.',
        text: '"Cidadão tem direitos que o Estado deve. Usuário tem termos de serviço que aceita sem ler. A troca de palavra foi a troca de tudo." Da Conclusão.' },
      'arquivo-zero': { page: 'home', name: 'Arquivo nº 0000', hint: 'Todo arquivo tem um anterior. O seu é o 0001.',
        text: 'Bloco gênesis do Bitcoin, 3 de janeiro de 2009. Seu navegador refez a conta e o hash bate. Você não confiou. Verificou.' },
      corrente: { page: 'book', name: 'A prova que denuncia', hint: 'Uma das provas trata de dinheiro sem dono. Tente adulterá-la.',
        text: 'Você mexeu numa prova e todas as de baixo denunciaram. Cada linha carrega a impressão digital da anterior. É assim que a blockchain guarda memória, e também por que ela não sabe esquecer.' },
      sinal: { page: 'book', name: 'O sinal de 1993', hint: 'Há um sinal fora das três frequências: o ano do primeiro Manifesto Cypherpunk.',
        text: '"A privacidade é necessária para uma sociedade aberta na era eletrônica." Eric Hughes, A Cypherpunk\'s Manifesto, 1993. É o manifesto que veio antes. Este livro cobra essa frase.' },
      gaveta: { page: 'author', name: 'A gaveta da tese', hint: 'Uma das fichas do informante tem puxador.',
        text: '"Em 2017, numa dissertação que quase ninguém leu. Era um trabalho de mestrado, com banca, nota e gaveta. Na época, achei que estava sendo pessimista. Olhando agora, eu estava sendo otimista." Do Manifesto.' },
      'a-sos': { page: 'author', name: 'A sós', hint: 'O informante só fala quando ninguém está vigiando.',
        text: 'Boston, 1890. A máquina nova era a câmera fotográfica portátil. Dois advogados, Warren e Brandeis, responderam com um direito: o de ficar só. Você acabou de usá-lo.' },
      carimbo: { page: 'download', name: 'A cópia debaixo do carimbo', hint: 'O que é carimbado também descola. Insista.',
        text: 'Copie uma cédula digital e o original continua com você. Isso se chama gasto duplo, e quebra o dinheiro. Num livro livre, é o plano: em 22/05/2028, copie, estude e redistribua.' },
      fatia: { page: 'download', name: 'A primeira fatia', hint: 'A data da liberação não é por acaso. Gire a tranca até o ano em que ela nasceu.',
        text: 'Em 22 de maio de 2010, Laszlo Hanyecz contou num fórum que tinha trocado 10.000 bitcoins por duas pizzas. O dia virou o Bitcoin Pizza Day, e é por isso que o livro fica livre num 22 de maio.' },
    },
  },
  en: {
    open: 'relics', title: 'Relics', found: 'Relic found', close: 'Close', missing: 'not found', here: 'on this page',
    lead: 'There are eight, two in each annex. The list of what you found stays only in this browser.',
    all: 'You hold all eight',
    allLead: 'One door is left. It is at the end of every page, in the sentence that says there is no way out. Insist on it. But a door is not a key: the word that opens it can only come from someone.',
    items: {
      cidadao: { page: 'home', name: 'The word taken back', hint: 'They struck out a word of yours. Insist.',
        text: '"A citizen has rights the State owes. A user has terms of service they accept without reading. The swap of a word was the swap of everything." From the Conclusion.' },
      'arquivo-zero': { page: 'home', name: 'File No. 0000', hint: 'Every file has one before it. Yours is 0001.',
        text: 'Bitcoin genesis block, 3 January 2009. Your browser redid the math and the hash matches. You did not trust. You verified.' },
      corrente: { page: 'book', name: 'The evidence that tells', hint: 'One piece of evidence is about money with no owner. Try tampering with it.',
        text: 'You touched one piece of evidence and every one below gave it away. Each line carries the fingerprint of the one before. That is how a blockchain keeps memory, and also why it cannot forget.' },
      sinal: { page: 'book', name: 'The 1993 signal', hint: 'There is a signal outside the three frequencies: the year of the first Cypherpunk\'s Manifesto.',
        text: '"Privacy is necessary for an open society in the electronic age." Eric Hughes, A Cypherpunk\'s Manifesto, 1993. It is the manifesto that came before. This book collects on that sentence.' },
      gaveta: { page: 'author', name: 'The thesis drawer', hint: 'One of the informant\'s cards has a handle.',
        text: '"In 2017, in a dissertation almost nobody read. It was a master\'s thesis, with a committee, a grade and a drawer. At the time, I thought I was being pessimistic. Looking at it now, I was being optimistic." From the Manifesto.' },
      'a-sos': { page: 'author', name: 'Alone at last', hint: 'The informant only talks when no one is watching.',
        text: 'Boston, 1890. The new machine was the portable camera. Two lawyers, Warren and Brandeis, answered with a right: the right to be let alone. You just used it.' },
      carimbo: { page: 'download', name: 'The copy under the stamp', hint: 'What gets stamped can also peel off. Insist.',
        text: 'Copy a digital banknote and you still hold the original. That is called double spending, and it breaks money. With a free book, it is the plan: on 22 May 2028, copy, study and pass it on.' },
      fatia: { page: 'download', name: 'The first slice', hint: 'The release date is no accident. Turn the lock back to the year it was born.',
        text: 'On 22 May 2010, Laszlo Hanyecz told a forum he had traded 10,000 bitcoins for two pizzas. The day became Bitcoin Pizza Day, and that is why the book goes free on a 22 May.' },
    },
  },
};
