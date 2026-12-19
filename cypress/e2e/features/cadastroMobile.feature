# language: pt
Funcionalidade: Fluxos de Paciente - Mobile (390x844)

  Cenário: [Mobile] CT-04 - Validar carregamento do formulário de cadastro em tela mobile (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    Então devo ser redirecionado para a página de cadastro

  Cenário: [Mobile] CT-05 - Validar botão Cadastrar desabilitado com campos obrigatórios vazios em tela mobile (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    Então o botão "Cadastrar" deve permanecer bloqueado em tela mobile

  Cenário: [Mobile] CT-06 - Validar mensagens de erro ao clicar em Cadastrar com campos vazios (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Criar conta"
    E clico no botão "Cadastrar" sem preencher os campos
    Então devem ser exibidas mensagens de erro de preenchimento obrigatório

  Cenário: [Mobile] CT-07 - Validar acesso à tela de login em tela mobile (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Entrar" em tela mobile
    Então devo visualizar o formulário de login em tela mobile

  Cenário: [Mobile] CT-08 - Validar erro ao tentar login com credenciais inválidas em tela mobile (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Entrar" em tela mobile
    E preencho credenciais inválidas de login no mobile
    E confirmo o login em tela mobile
    Então deve exibir mensagem de erro de autenticação no mobile

  Cenário: [Mobile] CT-09 - Validar tentativa de login com campos vazios em tela mobile (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Entrar" em tela mobile
    Então deve permanecer na tela de login exibindo o botão desabilitado

  Cenário: [Mobile] CT-10 - Validar navegação para recuperação de senha a partir do login mobile (390x844)
    Dado que estou utilizando uma tela mobile
    E acesso a página inicial da Lacrei Saúde
    Quando clico no botão "Entrar" em tela mobile
    E clico em "Esqueci minha senha" em tela mobile
    Então devo ser redirecionado para a tela de recuperação de senha no mobile