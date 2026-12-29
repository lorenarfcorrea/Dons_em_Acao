# Dons em Ação

<p align="center">
  <img src="images/logo.png" alt="Logo Dons em Ação" width="220">
</p>


## Acesso à aplicação

A aplicação web está disponível no seguinte endereço:

[Dons em Ação - Acessar aplicação](https://lorenarfcorrea.github.io/Dons_em_Acao/)

## Sobre o projeto

O Dons em Ação é uma aplicação web desenvolvida como projeto
de extensão acadêmica, com o objetivo de conectar pessoas
dispostas a oferecer seus dons, talentos e habilidades
a pessoas que necessitam de ajuda.

A ideia surgiu da necessidade de facilitar a comunicação
e a organização do voluntariado dentro das igrejas e comunidades,
utilizando a tecnologia para aproximar pessoas e incentivar
a solidariedade.

O projeto foi inicialmente direcionado à Canaã Church,
localizada em Newark, New Jersey, nos Estados Unidos,
mas poderá ser utilizado por outras igrejas e comunidades.

## Objetivos

- Incentivar o voluntariado e a solidariedade.
- Conectar voluntários às necessidades da comunidade.
- Facilitar a organização das atividades voluntárias.
- Fortalecer os vínculos sociais e o sentimento de pertencimento.
- Aplicar os conhecimentos adquiridos durante o curso
  na solução de um problema real.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage
- JSON
- Eclipse IDE

## Funcionalidades

- Cadastro e seleção de perfis de voluntários e solicitantes.
- Cadastro de dons, talentos, habilidades, cidade e disponibilidade.
- Validação de campos obrigatórios e confirmação do cadastro.
- Cadastro, edição e cancelamento de oportunidades de voluntariado.
- Match entre voluntários e oportunidades, com horários compatíveis total ou parcialmente.
- Gerenciamento de interesses, convites e confirmações de participação.
- Histórico de buscas por solicitante, sem pesquisas repetidas.
- Indicadores de voluntários, oportunidades cadastradas e buscas distintas.
- Exportação e importação de relatórios de voluntários e buscas em formato CSV.

## Match inteligente

O sistema compara automaticamente as habilidades, a localização e a
disponibilidade dos voluntários com os requisitos das oportunidades cadastradas.
O algoritmo utiliza regras de compatibilidade e considera cidades próximas.

A compatibilidade de horário pode ser total ou parcial. Por exemplo, uma pessoa
disponível das 9h às 12h pode ser encontrada para uma oportunidade das 8h às 13h.
O aplicativo informa o período em que ela pode ajudar, permitindo que o
solicitante avalie essa disponibilidade.

## Estrutura do projeto

Dons_em_Acao/
    ├── images/
    │   └── logo.png
    ├── index.html
    └── README.md

A versão atual concentra o HTML, o CSS e o JavaScript no arquivo index.html.
O projeto também contém as pastas css e js, utilizadas durante etapas
anteriores do desenvolvimento para organizar os códigos em arquivos separados.

## Como executar

1. Baixe os arquivos do projeto.
2. Abra o arquivo index.html no navegador.
3. Escolha entre as opções "Quero ser voluntário"
   ou "Busco voluntários".
4. Preencha as informações solicitadas para utilizar
   as funcionalidades da aplicação.

## Testes e melhorias

Durante os testes com a comunidade, identifiquei pontos que poderiam facilitar
a utilização do aplicativo. A identificação do voluntário foi transferida para
o início do cadastro, antes da escolha das habilidades.

Um voluntário relatou dificuldade para salvar o perfil porque a informação
da cidade obrigatória não estava clara. A validação foi melhorada para informar
quais campos precisam ser preenchidos antes de concluir o cadastro.

Os testes em dispositivos diferentes mostraram que os dados do LocalStorage
ficam no navegador em que foram cadastrados. Também foi identificada a necessidade
de considerar horários parcialmente compatíveis. A busca passou a mostrar o
período em comum entre a disponibilidade e a oportunidade.

## Objetivos de Desenvolvimento Sustentável (ODS)

- ODS 3 - Saúde e bem-estar.
- ODS 4 - Educação de qualidade.
- ODS 10 - Redução das desigualdades.
- ODS 11 - Cidades e comunidades sustentáveis.
- ODS 17 - Parcerias e meios de implementação.

## Armazenamento de dados

Nesta primeira versão, os dados são armazenados localmente no navegador por
meio do LocalStorage.

Uma pessoa responsável pela gestão do voluntariado pode utilizar o aplicativo
no mesmo navegador para cadastrar voluntários e oportunidades, consultar as
correspondências identificadas pelo sistema e acompanhar os interesses e convites.
O acesso aos cadastros de diferentes dispositivos depende de armazenamento
compartilhado, previsto como melhoria futura.

Os relatórios CSV permitem transferir os perfis de voluntários e o histórico de
buscas entre dispositivos. O histórico registra as informações das pesquisas,
enquanto o indicador de oportunidades considera as vagas efetivamente cadastradas.

## Privacidade dos dados

A aplicação coleta apenas as informações necessárias
para o funcionamento do cadastro e do match entre
voluntários e oportunidades.

Nesta versão, os registros são armazenados localmente
no navegador e não são compartilhados automaticamente
com outros usuários ou dispositivos.

## Melhorias futuras

- Implementação de banco de dados online.
- Criação de sistema de login.
- Compartilhamento de informações entre dispositivos.
- Melhoria da segurança e privacidade dos dados.
- Implementação de notificações.

## Desenvolvimento

Atividades Extensionistas II - Tecnologia Aplicada à Inclusão Digital - Projeto

Desenvolvido por Lorena Correa.

## Inspiração

"Sirvam uns aos outros, cada um conforme o dom que recebeu."

1 Pedro 4:10
