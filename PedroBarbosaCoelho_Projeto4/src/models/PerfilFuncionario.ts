import { IMensageria } from "./interfaces/IMensageria";
import { ICurtivel } from "./interfaces/ICurtivel";
import { MensagemPublica } from "./MensagemPublica";
import { MensagemPrivada } from "./MensagemPrivada";

export class PerfilFuncionario implements IMensageria, ICurtivel {
  mensagensPublicas: MensagemPublica[] = [];
  mensagensPrivadas: MensagemPrivada[] = [];
  curtidas: PerfilFuncionario[] = [];

  constructor(
    public id: number,
    public nome: string,
    public cargo: string,
    public descricao: string,
    public quantAnosEmpresa: number
  ) {}

  enviarMensagemPublica(perfilFunc: PerfilFuncionario, mensagem: MensagemPublica): void {
    if (mensagem.idFROM !== this.id || mensagem.idTO !== perfilFunc.id) {
      // coerência mínima
      mensagem.idFROM = this.id;
      mensagem.idTO = perfilFunc.id;
    }
    perfilFunc.mensagensPublicas.push(mensagem);
  }

  enviarMensagemPrivada(perfilFunc: PerfilFuncionario, mensagem: MensagemPrivada): void {
    if (mensagem.idFROM !== this.id || mensagem.idTO !== perfilFunc.id) {
      mensagem.idFROM = this.id;
      mensagem.idTO = perfilFunc.id;
    }
    perfilFunc.mensagensPrivadas.push(mensagem);
  }

  serCurtidaPor(perfilFunc: PerfilFuncionario): void {
    if (perfilFunc.id === this.id) return; // não pode curtir a si mesmo
    if (!this.curtidas.some(p => p.id === perfilFunc.id)) {
      this.curtidas.push(perfilFunc);
    }
  }
}
