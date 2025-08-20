import { IMensagem } from "./interfaces/IMensagem";
import { ICurtivel } from "./interfaces/ICurtivel";
import { PerfilFuncionario } from "./PerfilFuncionario";

export class MensagemPublica implements IMensagem, ICurtivel {
  constructor(
    public idFROM: number,
    public idTO: number,
    public mensagem: string,
    public curtidas: PerfilFuncionario[] = []
  ) {}

  // Ex.: “De <idTO>: <mensagem>, disse <idFROM>.”
  exibirMensagem(_idLeitor: number): string {
    return `De ${this.idTO}: ${this.mensagem}, disse ${this.idFROM}.`;
  }

  serCurtidaPor(perfilFunc: PerfilFuncionario): void {
    if (!this.curtidas.some(p => p.id === perfilFunc.id)) {
      this.curtidas.push(perfilFunc);
    }
  }
}
