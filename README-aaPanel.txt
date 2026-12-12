S2TI | PACOTE ESTÁTICO PARA aaPanel
====================================

O pacote inclui a página institucional da S2TI e uma página exclusiva do Conectaí em /conectai/. Ele não publica o site.

ESTRUTURA PRINCIPAL
- index.html                  Página S2TI servida na raiz do domínio
- assets/site.css             Estilos responsivos da página S2TI
- assets/site.js              Menu móvel e ampliação das capturas do S2TI
- assets/s2ti-logo.png        Logo S2TI fornecido pela empresa
- assets/favicon.ico          Ícone do site S2TI
- assets/flowbuilder-demo.jpg e assets/atendimentos-abertos.jpg  Capturas sanitizadas usadas na página S2TI
- conectai/index.html         Página exclusiva com as informações do Conectaí
- conectai/assets/            CSS e JavaScript do build anterior do Conectaí
- conectai/favicon.ico e imagens de produto  Arquivos locais da página Conectaí
- robots.txt                  Permite rastreamento público

LINKS
- Na página S2TI, o botão “Conheça o Conectaí” abre /conectai/.
- Na página S2TI, “Acessar o app” continua abrindo https://app.compraoseu.com/.
- A página exclusiva Conectaí também mantém o botão de acesso ao app e os contatos já configurados.
- O endereço completo ficará, por exemplo, https://s2tisolucoes.com.br/conectai/, se este for o domínio instalado para receber o pacote. A rota é relativa, então não grava o domínio no código.

INSTALAÇÃO NO aaPanel
1. Faça backup do conteúdo atual da pasta pública antes de substituir ou adicionar arquivos.
2. Extraia o ZIP no computador.
3. Envie o conteúdo da pasta s2ti-aapanel para o document root do domínio. Não envie somente index.html e não deixe uma pasta extra s2ti-aapanel dentro do document root.
4. Confirme que index.html, assets/, conectai/ e robots.txt estão juntos no document root. Dentro de conectai/ devem ficar index.html, assets/, favicon.ico, flowbuilder-demo.jpg e atendimentos-abertos.jpg.
5. Ative HTTPS/SSL e abra a página principal. Teste “Conheça o Conectaí” e “Acessar o app”. O botão de conhecer deve abrir /conectai/; o app deve abrir o endereço acima.
6. Para atualizar o Conectaí no futuro, preserve a pasta conectai/ inteira e envie todos os arquivos nela contidos.

DOMÍNIO, INDEXAÇÃO E COMPARTILHAMENTO
Canonical, og:url, sitemap.xml e imagem social absoluta não foram inventados porque o domínio final não foi confirmado. Após confirmar o domínio, configure esses metadados com as URLs reais. O robots.txt permite rastreamento.

SEGURANÇA E PRIVACIDADE
As páginas são estáticas. Não há formulário de envio, login, banco de dados ou cookies de rastreamento. As capturas locais tiveram informações pessoais ocultadas. Mantenha HTTPS ativo, desative listagem de diretórios e use permissões usuais de leitura (arquivos 644, pastas 755; não use 777).

OBSERVAÇÕES
Recursos, canais e integrações do Conectaí podem depender da versão e da configuração da conta. Os tutoriais do SINDTR podem ser antigos; confirme com a equipe se os procedimentos ainda correspondem à versão em uso.
