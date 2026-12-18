# language: pt
Funcionalidade: Recuperação de senha
  Como pessoa usuária
  Quero solicitar a recuperação da minha senha
  Para recuperar o acesso à minha conta

  Cenário: Acessar a tela de recuperação de senha a partir do login
    Dado que estou na tela de login da Lacrei Saúde
    Quando clico em "Esqueci minha senha"
    Então devo ser direcionado para o formulário de recuperação de senha

  Cenário: Solicitar recuperação com e-mail válido
    Dado que estou no formulário de recuperação de senha
    Quando preencho o campo de e-mail com um endereço válido e envio
    Então devo visualizar feedback de confirmação ou instrução de envio

  Cenário: Validar erro ao enviar e-mail vazio ou inválido
    Dado que estou no formulário de recuperação de senha
    Quando envio o formulário com e-mail vazio ou em formato inválido
    Então devo visualizar mensagem de validação e não deve ocorrer envio