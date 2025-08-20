import { PerfilFuncionario } from "./models/PerfilFuncionario";
import { FuncionarioRepository } from "./repositories/FuncionarioRepository";
import { MensagemRepository } from "./repositories/MensagemRepository";
import { SocialService } from "./services/SocialService";

const funcRepo = new FuncionarioRepository();
const msgRepo = new MensagemRepository();
const service = new SocialService(funcRepo, msgRepo);

// cria perfis
const ana  = funcRepo.save(new PerfilFuncionario(1, "Ana",  "Dev",        "Gosta de backend", 3));
const joao = funcRepo.save(new PerfilFuncionario(2, "João", "DevOps",     "Automação é vida", 5));
const bia  = funcRepo.save(new PerfilFuncionario(3, "Bia",  "UX Designer","Apaixonada por UX", 2));

// a) curtir perfis
service.curtirPerfil(1, 2); // Ana curte João
service.curtirPerfil(2, 1); // João curte Ana (amizade)
service.curtirPerfil(3, 1); // Bia curte Ana

// b) + c) mensagem pública e curtida
const mPub = service.enviarMensagemPublica(1, 2, "Você é uma excelente pessoa!");
if (mPub) {
  service.curtirMensagemPublica(3, mPub); // Bia curte a mensagem
  console.log("Mensagem pública:", mPub.exibirMensagem(999));
}

// d) mensagem privada
const mPriv = service.enviarMensagemPrivada(2, 1, "Feedback do deploy: parabéns!");
if (mPriv) {
  console.log("Privada (Ana lendo):", mPriv.exibirMensagem(1)); // mostra
  console.log("Privada (Bia lendo):", mPriv.exibirMensagem(3)); // bloqueia
}

// e) amigos (curtida mútua)
const amigosDaAna = service.getAmigos(1).map(p => p.nome);
console.log("Amigos da Ana:", amigosDaAna);

// f) retribuir curtidas
service.retribuirCurtidas(1);
console.log("Quem Ana curtiu após retribuir:", ana.curtidas.map(p => p.nome));

if (mPub) {
  console.log("Curtidas da mensagem pública:", mPub.curtidas.map(p => p.nome));
}
