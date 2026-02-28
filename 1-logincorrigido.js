// --- Sistema de login ---
// Objetivo deste código é simular um processo de login, onde o usuário tenta acessar o sistema usando um nome de usuário e senha pré-cadastrados. Identifique se há erros na lógica de execução do código e corrija-os, se necessário.

// Os valores de usuário e senha cadastrados não devem ser alterados.
const usuarioCadastrado = "admin";
const senhaCadastrada = "1234";

let tentativaUsuario = "Lucas";
let tentativaSenha = "1234";

if ((tentativaUsuario === usuarioCadastrado && tentativaSenha === senhaCadastrada)) console.log("Login realizado com sucesso!");
 else console.log("Senha ou Login incorreta!" + "\n" + "Tente novamente mais tarde.")
 


// Correção: Tinha um console.log a mais que estava e faltava mais um igual na area de tentativaUsuario e tentativaSenha, o que fazia com que o código não funcionasse corretamente. <br>
// Agora, o código verifica se ambos, o nome de usuário e a senha, estão corretos antes de conceder acesso.