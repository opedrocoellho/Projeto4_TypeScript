import { MensagemPublica } from "../models/MensagemPublica";
import { MensagemPrivada } from "../models/MensagemPrivada";

export class MensagemRepository {
  publicas: MensagemPublica[] = [];
  privadas: MensagemPrivada[] = [];

  addPublica(m: MensagemPublica) { this.publicas.push(m); }
  addPrivada(m: MensagemPrivada) { this.privadas.push(m); }
}
