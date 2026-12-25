// Quatro lemas da home: o que cada um quer dizer, com base no livro.
import type { Lang } from '../routes';
interface Motto { id: 'verify' | 'code' | 'privacy' | 'freedom'; text: string; tone?: 'cold' | 'red'; rot: 1 | 2 | 3 | 4 }
export const MOTTOS: Motto[] = [
  { id: 'verify', text: "DON'T TRUST, VERIFY", rot: 1 },
  { id: 'code', text: 'CODE IS LAW', tone: 'cold', rot: 2 },
  { id: 'privacy', text: 'PRIVACY IS NORMAL', rot: 3 },
  { id: 'freedom', text: 'FREEDOM OVER CONVENIENCE', tone: 'red', rot: 4 },
];
export const mottoText: Record<Lang, { hint: string; checked: string; zero: string; noMath: string; why: Record<Motto['id'], string> }> = {
  pt: {
    hint: 'toque num carimbo',
    checked: 'SHA-256 da frase, calculado agora no seu navegador. Confira em qualquer outro lugar: dá o mesmo.',
    zero: 'Cabeçalho do bloco gênesis, SHA-256 duas vezes, calculado agora no seu navegador. O hash bate com o que o mundo inteiro conhece.',
    noMath: 'Este navegador não faz a conta aqui. Confira em outro:',
    why: {
      verify: 'Não confie, verifique. O Bitcoin disse isso sobre dinheiro; o livro diz de volta sobre tudo. Não confie no Estado, na empresa, nem no autor.',
      code: 'O código é lei. Quem desenha o sistema decide o que você pode fazer, antes de qualquer lei. A frase continua verdadeira. O que mudou foi quem segura a caneta.',
      privacy: 'Privacidade é normal. Ela não é segredo de quem deve: é o que sustenta uma sociedade aberta. Até a câmera ali em cima desvia o olhar quando você toca aqui.',
      freedom: 'Liberdade acima da conveniência. Ninguém entrega a privacidade num gesto consciente: troca por segundos de conforto, toque por toque.',
    },
  },
  en: {
    hint: 'tap a stamp',
    checked: 'SHA-256 of the phrase, computed just now in your browser. Check it anywhere else: you get the same.',
    zero: 'Genesis block header, SHA-256 twice, computed just now in your browser. The hash matches the one the whole world knows.',
    noMath: 'This browser cannot do the math here. Check it in another:',
    why: {
      verify: 'Bitcoin said this about money; the book says it back about everything. Do not trust the State, the company, or the author.',
      code: 'Whoever designs the system decides what you can do, before any law does. The phrase is still true. What changed is who holds the pen.',
      privacy: 'It is not a secret kept by the guilty: it is what holds an open society together. Even the camera up there looks away when you touch this one.',
      freedom: 'No one hands over privacy in one conscious gesture. It is traded for seconds of comfort, tap by tap.',
    },
  },
};
