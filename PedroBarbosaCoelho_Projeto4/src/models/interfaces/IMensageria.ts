import type { MensagemPublica } from "../MensagemPublica";
import type { MensagemPrivada } from "../MensagemPrivada";

export interface IMensageria {
  mensagensPublicas: MensagemPublica[];
  mensagensPrivadas: MensagemPrivada[];

  enviarMensagemPublica(perfilFunc: any, mensagem: MensagemPublica): void;
  enviarMensagemPrivada(perfilFunc: any, mensagem: MensagemPrivada): void;
}
