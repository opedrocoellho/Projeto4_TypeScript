import { IMensagem } from "./interfaces/IMensagem";

export class MensagemPrivada implements IMensagem {
  constructor(
    public idFROM: number,
    public idTO: number,
    public mensagem: string
  ) {}

  // Se o leitor for o destinatário, mostra como público; senão, bloqueia.
  exibirMensagem(idLeitor: number): string {
    if (idLeitor === this.idTO) {
      return `De ${this.idTO}: ${this.mensagem}, disse ${this.idFROM}.`;
    }
    return "A mensagem é privada para esse leitor.";
  }
}
