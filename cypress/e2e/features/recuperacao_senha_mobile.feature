# language: pt
Funcionalidade: Recuperação de senha - Mobile (390x844)
  Como pessoa usuária em dispositivo mobile
  Quero solicitar a recuperação da minha senha
  Para recuperar o acesso à minha conta

  Cenário: [Mobile] Acessar a tela de recuperação de senha a partir do login
    Dado que estou na tela de login da Lacrei Saúde em tela mobile
    Quando clico em "Esqueci minha senha" no mobile
    Então devo ser direcionado para o formulário de recuperação de senha no mobile

  Cenário: [Mobile] Solicitar recuperação com e-mail válido
    Dado que estou no formulário de recuperação de senha em tela mobile
    Quando preencho o campo de e-mail com um endereço válido e envio no mobile
    Então devo visualizar feedback de confirmação ou instrução de envio no mobile

  Cenário: [Mobile] Validar erro ao enviar e-mail vazio ou inválido
    Dado que estou no formulário de recuperação de senha em tela mobile
    Quando envio o formulário com e-mail vazio ou em formato inválido no mobile
    Então devo visualizar mensagem de validação e não deve ocorrer envio no mobile