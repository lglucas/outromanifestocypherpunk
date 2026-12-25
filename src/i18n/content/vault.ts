// Cofre do rodapé. A senha não está aqui nem em lugar nenhum do código.
import type { Lang } from '../routes';
const pt = {
  ghost: [['não', true], [' há para onde correr', false]] as [string, boolean][],
  ghostOpen: 'há para onde correr',
  title: 'Você achou a porta',
  lead: 'Ela só abre para quem recebeu a palavra de alguém.',
  label: 'Palavra-passe', button: 'Abrir', busy: 'girando a tranca…', close: 'Fechar',
  err: { code: 'Não é essa. A porta continua onde está.', wait: 'Tentativas demais. Volte em dez minutos.', empty: 'O cofre está vazio agora. Avise quem te mandou.', net: 'Sem conexão com o cofre. Tente de novo.' },
  openTitle: 'Aberto',
  openLead: 'Se você chegou aqui, alguém confiou em você. O livro inteiro, sem cadastro e sem ninguém no meio.',
  files: { 'pt-pdf': 'Português · PDF', 'pt-epub': 'Português · EPUB', 'en-pdf': 'Inglês · PDF', 'en-epub': 'Inglês · EPUB' },
  how: 'O PDF abre em qualquer aparelho. O EPUB ajusta a letra ao tamanho da tela: no iPhone, abra com o app Livros; no Android, com o Play Livros; no Kindle, envie pelo Send to Kindle. Os links valem por dez minutos.',
};
const en: typeof pt = {
  ghost: [['there is ', false], ['nowhere', true], [' to run', false]],
  ghostOpen: 'there is now here to run',
  title: 'You found the door',
  lead: 'It only opens for those who were given the word.',
  label: 'Passphrase', button: 'Open', busy: 'turning the lock…', close: 'Close',
  err: { code: 'Not that one. The door stays where it is.', wait: 'Too many tries. Come back in ten minutes.', empty: 'The vault is empty right now. Tell whoever sent you.', net: 'No connection to the vault. Try again.' },
  openTitle: 'Open',
  openLead: 'If you got here, someone trusted you. The whole book, no sign-up, no one in between.',
  files: { 'pt-pdf': 'Portuguese · PDF', 'pt-epub': 'Portuguese · EPUB', 'en-pdf': 'English · PDF', 'en-epub': 'English · EPUB' },
  how: 'The PDF opens on any device. The EPUB fits the text to your screen: on iPhone, open it with Books; on Android, with Play Books; on Kindle, use Send to Kindle. The links last ten minutes.',
};
export const vault: Record<Lang, typeof pt> = { pt, en };
