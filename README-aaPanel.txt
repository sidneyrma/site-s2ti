S2TI | PACOTE ESTÁTICO PARA aaPanel
====================================

O pacote não publica o site. Ele contém uma página institucional única para a marca S2TI, com seções para SINDTR e Conectaí.

ESTRUTURA
- index.html                 Página principal a ser servida na raiz do domínio
- assets/site.css            Estilos responsivos
- assets/site.js             Menu móvel, ampliação das capturas e animações acessíveis
- assets/s2ti-logo.png       Logo original enviado pela empresa
- assets/favicon.ico         Ícone do site derivado do logo
- assets/favicon-32.png      Ícone PNG
- assets/apple-touch-icon.png Ícone para dispositivos Apple
- assets/flowbuilder-demo.jpg  Captura sanitizada do FlowBuilder
- assets/atendimentos-abertos.jpg Captura sanitizada do painel de atendimentos
- robots.txt                 Permite rastreamento público da página

INSTALAÇÃO NO aaPanel
1. Faça backup da pasta atual do site antes de substituir arquivos.
2. Extraia o ZIP no computador.
3. Envie o CONTEÚDO desta pasta para o document root do domínio (index.html deve ficar diretamente na raiz, não dentro de uma pasta extra).
4. Ative HTTPS/SSL no aaPanel e teste a página no domínio antes de remover o backup.
5. O clique no logo S2TI leva ao início desta página. O menu leva às seções SINDTR e Conectaí. “Acessar o app” abre https://app.compraoseu.com/.

DOMÍNIO, INDEXAÇÃO E COMPARTILHAMENTO
O domínio final ainda precisa ser confirmado. Por isso, esta versão não inventa canonical, og:url, endereço de sitemap.xml ou imagem social absoluta. Depois de escolher o domínio, configure esses metadados com a URL real e adicione sitemap.xml. O robots.txt já permite rastreamento.

REDIRECIONAMENTO DO SITE ANTIGO
Este pacote configura apenas a raiz do novo domínio institucional. Se o domínio antigo do Conectaí precisar redirecionar para a nova página, configure um redirecionamento 301 separado no aaPanel após confirmar os domínios de origem e destino. Não há redirecionamento automático embutido no HTML.

SEGURANÇA E PRIVACIDADE
A página é estática: não contém formulário, área de login, banco de dados, cookies de rastreamento ou bibliotecas externas. Os links externos abrem com proteção noopener/noreferrer. Mantenha HTTPS ativo, desative listagem de diretórios e configure cabeçalhos HTTP de segurança no aaPanel conforme o servidor (Nginx ou Apache). As capturas do Conectaí estão incluídas como arquivos locais e tiveram informações pessoais ocultadas.

OBSERVAÇÕES DE CONTEÚDO
Alguns tutoriais do SINDTR são publicações antigas. A página avisa o visitante para confirmar com a equipe se o procedimento corresponde à versão atual do sistema. Recursos e integrações aparecem condicionados à versão/configuração.
