import { PerfilFuncionario } from "../models/PerfilFuncionario";
import { MensagemPublica } from "../models/MensagemPublica";
import { MensagemPrivada } from "../models/MensagemPrivada";
import { FuncionarioRepository } from "../repositories/FuncionarioRepository";
import { MensagemRepository } from "../repositories/MensagemRepository";

export class SocialService {
  constructor(
    private funcRepo: FuncionarioRepository,
    private msgRepo: MensagemRepository
  ) {}

  // 1) um perfil curtir outro perfil
  curtirPerfil(idQuemCurte: number, idCurtido: number): void {
    const a = this.funcRepo.findById(idQuemCurte);
    const b = this.funcRepo.findById(idCurtido);
    if (!a || !b || a.id === b.id) return;
    b.serCurtidaPor(a);
  }

  // 2) curtir mensagem pública
  curtirMensagemPublica(idQuemCurte: number, mensagem: MensagemPublica): void {
    const leitor = this.funcRepo.findById(idQuemCurte);
    if (!leitor) return;
    mensagem.serCurtidaPor(leitor);
  }

  // 3) enviar mensagem pública
  enviarMensagemPublica(idFrom: number, idTo: number, texto: string): MensagemPublica | undefined {
    const de = this.funcRepo.findById(idFrom);
    const para = this.funcRepo.findById(idTo);
    if (!de || !para) return;
    const m = new MensagemPublica(idFrom, idTo, texto);
    de.enviarMensagemPublica(para, m);
    this.msgRepo.addPublica(m);
    return m;
  }

  // 4) enviar mensagem privada
  enviarMensagemPrivada(idFrom: number, idTo: number, texto: string): MensagemPrivada | undefined {
    const de = this.funcRepo.findById(idFrom);
    const para = this.funcRepo.findById(idTo);
    if (!de || !para) return;
    const m = new MensagemPrivada(idFrom, idTo, texto);
    de.enviarMensagemPrivada(para, m);
    this.msgRepo.addPrivada(m);
    return m;
  }

  // 5) dado um perfil, recuperar todos os seus amigos (curtida mútua)
  getAmigos(idPerfil: number): PerfilFuncionario[] {
    const p = this.funcRepo.findById(idPerfil);
    if (!p) return [];
    // amigos: quem p curtiu E também curtiu p
    const quemPCurtiu = this.funcRepo.all().filter(x => x.curtidas.some(c => c.id === p.id));
    const quemPcurte = p.curtidas;
    return quemPcurte.filter(x => quemPCurtiu.some(y => y.id === x.id));
  }

  // 6) dado um perfil, recuperar todos que curtiram esse perfil e fazer com que ele curta de volta
  retribuirCurtidas(idPerfil: number): void {
    const p = this.funcRepo.findById(idPerfil);
    if (!p) return;
    // quem curtiu p mas p ainda não curtiu
    const candidatos = this.funcRepo
      .all()
      .filter(x => x.curtidas.some(c => c.id === p.id))
      .filter(x => !p.curtidas.some(c => c.id === x.id));
    for (const x of candidatos) {
      this.curtirPerfil(p.id, x.id);
    }
  }
}
