export interface IMensagem {
  idFROM: number;      // quem envia
  idTO: number;        // quem recebe
  mensagem: string;    // conteúdo textual
  exibirMensagem(idLeitor: number): string;
}
