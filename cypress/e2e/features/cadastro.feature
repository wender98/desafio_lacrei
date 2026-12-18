# language: pt
Funcionalidade: Acesso e cadastro de paciente
  Como pessoa paciente
  Quero acessar a página inicial da Lacrei Saúde
  Para iniciar o meu cadastro ou login na plataforma

  Cenário: Acessar a página inicial da área de pacientes
    Dado que acesso a página inicial da Lacrei Saúde
    Então devo visualizar a página carregada corretamente

  Cenário: Acessar o formulário de criação de conta
    Dado que acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    Então devo ser redirecionado para a página de cadastro

   Cenário: Validar campo obrigatório no formulário de cadastro
    Dado que acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    E preencho o campo "Digite seu nome civil ou social" com "Maria"
    E deixo o campo "Digite seu sobrenome" em branco
    Então devo visualizar a mensagem "Este campo é obrigatório."

    Cenário: Preencher formulário de cadastro com dados válidos
    Dado que acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    E preencho o campo "Digite seu nome civil ou social" com "Maria"
    E preencho o campo "Digite seu sobrenome" com "Silva"
    E preencho o campo "Digite seu e-mail" com "biceca7692@keyoils.com"
    E preencho o campo "Confirme seu e-mail" com "biceca7692@keyoils.com"
    E preencho o campo "Digite uma senha" com "Teste@123"
    E preencho o campo "Confirme sua senha" com "Teste@123"
    E aceito os termos e confirmo ter 18 anos ou mais
    Então o botão "Cadastrar" deve estar habilitado

    Cenário: Validar erro quando as senhas não coincidem
    Dado que acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    E preencho o campo "Digite uma senha" com "Teste@123"
    E preencho o campo "Confirme sua senha" com "OutraSenha@123"
    Então o botão "Cadastrar" deve estar desabilitado

    Cenário: Validar erro quando os e-mails não coincidem
    Dado que acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    E preencho o campo "Digite seu e-mail" com "paciente.teste@exemplo.com"
    E preencho o campo "Confirme seu e-mail" com "biceca7692@keyoils.com"
    Então devo visualizar a mensagem "Os e-mails não correspondem, digite novamente."