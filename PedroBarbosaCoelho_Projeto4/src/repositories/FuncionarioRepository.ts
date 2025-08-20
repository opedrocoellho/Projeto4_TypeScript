import { PerfilFuncionario } from "../models/PerfilFuncionario";

export class FuncionarioRepository {
  private perfis: PerfilFuncionario[] = [];

  all(): PerfilFuncionario[] {
    return this.perfis;
  }

  save(perfil: PerfilFuncionario): PerfilFuncionario {
    const i = this.perfis.findIndex(p => p.id === perfil.id);
    if (i >= 0) this.perfis[i] = perfil; else this.perfis.push(perfil);
    return perfil;
  }

  findById(id: number): PerfilFuncionario | undefined {
    return this.perfis.find(p => p.id === id);
  }
}
