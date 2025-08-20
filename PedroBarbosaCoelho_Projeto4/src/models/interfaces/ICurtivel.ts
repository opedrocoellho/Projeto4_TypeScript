import { PerfilFuncionario } from "../PerfilFuncionario";

export interface ICurtivel {
  curtidas: PerfilFuncionario[];                 // quem curtiu
  serCurtidaPor(perfilFunc: PerfilFuncionario): void;
}
