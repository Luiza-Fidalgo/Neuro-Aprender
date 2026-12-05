# NeuroAprender

Plataforma experimental de atividades pedagógicas visuais, rotinas e acompanhamento com identificadores fictícios.

## Desenvolvimento

Requer Node.js compatível com Vite 8 e PHP 8.1+ com extensões PDO MySQL e mbstring na hospedagem.

```bash
npm install
npm run dev
```

**Modo demonstração (padrão até aprovação da cliente):** os cinco jogos, rotinas, perfis e acompanhamento funcionam sem PHP/MySQL. Os perfis e registros são totalmente fictícios, com exemplos iniciais e armazenamento local no navegador (`localStorage`). É possível adicionar, selecionar e excluir perfis, registrar/excluir sessões e restaurar os exemplos no cabeçalho. Não utilize dados reais de crianças. O modo demonstração não possui login ou isolamento entre pessoas que compartilham o mesmo navegador; não equivale a um teste de integração do servidor.

Para ativar explicitamente a API real **somente após a aprovação**, configure `VITE_DEMO_MODE=false` no ambiente de build do Vite, implante a API PHP com MySQL e siga os passos abaixo. A mudança requer uma nova compilação. O modo real não deve ser liberado para dados pessoais antes da validação de segurança e privacidade.

## Publicação na Hostinger (hospedagem PHP + MySQL)

1. Crie um banco MySQL e importe `database/schema.sql` pelo phpMyAdmin.
2. Copie `api/config.example.php` para `api/config.php` **no servidor**, preenchendo host, banco, usuário e senha. **Nunca publique esse arquivo no Git.**
3. No terminal local, gere um hash de senha sem expor a senha no repositório. Por exemplo, execute `php -r 'echo password_hash(readline("Senha: "), PASSWORD_DEFAULT), PHP_EOL;'`. Atenção: alguns terminais exibem os caracteres digitados. Use um gerenciador de senhas e uma senha forte.
4. No phpMyAdmin, crie o usuário inicial em `users` com `INSERT INTO users (username, password_hash) VALUES ('usuario_de_teste', 'HASH_GERADO');` substituindo o hash, sem inserir a senha em texto puro.
5. Execute `npm run build`. O build inclui os arquivos publicáveis da API em `dist/api`, mas **não** inclui `config.php`. Envie o conteúdo de `dist/` para `public_html/` da Hostinger. Coloque `config.php` em `public_html/api/`.
6. Ative HTTPS no domínio e verifique `https://seu-dominio/api/health` (resposta JSON com `status: ok`). Em seguida, teste o login e a persistência de um perfil fictício, inclusive após recarregar.
7. Antes de registrar dados pessoais ou sensíveis de crianças, conclua a avaliação de segurança, privacidade e adequação à LGPD. **O sistema não está validado para dados reais.**

> Em hostings com permissões restritas, não inclua arquivos de configuração secretos em arquivos públicos ou backups compartilhados. Considere medidas adicionais de proteção, retenção e recuperação antes do uso real.

## Estrutura

- `src/`: páginas e atividades React; login e cliente de API
- `api/`: rotas PHP protegidas por sessão, validação de acesso e token CSRF
- `database/schema.sql`: esquema MySQL com perfis vinculados a usuários e registros vinculados a perfis
- `vite.config.js`: cópia dos arquivos públicos de API durante o build

As rotas de perfis e acompanhamento exigem autenticação. Não há cadastro público de usuários. O usuário inicial é inserido manualmente no banco durante a instalação.

## Atividades disponíveis

- **Jogo da velha** (primeira atividade): tabuleiro 3×3, modo contra o computador ou em dupla, identificação de vitória/empate e reinício.
- **Jogo da memória**: 12 fases com 2 a 8 pares, cartas embaralhadas e sem cronômetro.
- **Sequência lógica**: 18 fases com situações do cotidiano; **rotina visual**: atividade interativa sem registro automático.

Para executar os testes de regras do jogo da velha, use `npm test` (Node.js com suporte ao `node:test`). Os resultados das partidas não são gravados no backend.

- **Jogo de damas** (segunda atividade): tabuleiro iniciante 6×6 (6 peças por lado) e clássico 8×8 (12 peças por lado), em dupla ou contra computador básico. Inclui captura obrigatória, lei da maioria, capturas múltiplas, damas voadoras e coroação. Inclui empate simplificado de 40 meios-lances de damas sem capturas ou movimentos de pedras. Não contempla todas as condições especiais de empate do regulamento oficial.

- **Complete o padrão** (quinta atividade): três níveis de dificuldade (fácil, médio e difícil), 16 desafios por nível, de 2 a 4 opções, dicas, resposta visual e progressão sem cronômetro. No nível difícil, as peças combinam padrões de formas e de cores. Respostas temporárias: não há armazenamento automático.

Os testes de lógica do Complete o Padrão estão em `tests/padroesLogica.test.js` e podem ser executados com `npm test`.

## Comunicação visual (CAA) — demonstração

A seção **Comunicação visual**, acessível pelo menu lateral e pela página inicial, inclui cartões de emoções, necessidades, ações e objetos, com ícones ilustrativos, frases de exemplo e uma prancha temporária para compor mensagens. Permite adicionar cartões, desfazer o último e limpar a mensagem. Não há envio de mensagens ao servidor nem associação a perfis. Os símbolos usados são apenas exemplos para avaliação da cliente e precisam ser validados com usuários e profissionais antes do uso real; a ferramenta não infere sentimentos nem substitui intervenção individualizada em CAA.

## Novos jogos de alfabetização e descobertas

Os jogos **Números, Alfabeto, Silabário, Vogais e Animais** foram integrados à página `Atividades`. Cada um contém três níveis (fácil, médio e difícil), com quinze desafios por nível: **225 desafios no total**. Há imagens/ícones ilustrativos, alternativas acessíveis por teclado/toque, dicas, feedback acolhedor e progressão sem cronômetro nem penalidades. As opções são reordenadas entre desafios. Os conteúdos usam palavras e convenções do português brasileiro; devem ser revisados com a professora antes do uso pedagógico real.

O modo demonstrativo não coleta respostas nem resultados individuais. No acompanhamento, os novos jogos estão disponíveis como atividades para registros fictícios. A lógica e a consistência do banco de desafios estão cobertas por `tests/jogosAprendizagem.test.js`; execute `npm test`.

## Ampliação das fases pedagógicas

Esta atualização amplia **oito jogos** sem eliminar desafios existentes. O **Jogo da Memória** oferece 12 fases progressivas (2 a 8 pares, símbolos variados e embaralhamento por partida). A **Sequência Lógica** oferece 18 situações de rotina, higiene, escola, alimentação, organização e lazer, com cartões em ordem embaralhada, dicas e progressão. O **Complete o Padrão** passa a oferecer 16 fases por nível (48 no total). **Números, Alfabeto, Silabário, Vogais e Animais** possuem 15 fases em cada um dos três níveis (225 desafios). As respostas não são associadas a perfis e não há cronômetro ou punição por erros. Antes do uso em sala de recursos, recomenda-se validação pedagógica das sequências, conteúdos e imagens.

As regras e os conjuntos de fases são verificados por testes automatizados com `npm test`.


## Prancha CAA ampliada — expressão de dor e partes do corpo

Na página **Comunicação visual**, o botão grande **"Estou com dor"** inicia uma mensagem e abre a categoria **Dor e corpo**. A criança pode escolher uma ou mais partes do corpo, indicar **"Não sei onde dói"** e/ou **"Preciso de ajuda"**. A frase textual é montada automaticamente com concordância das preposições (ex.: "Estou com dor na cabeça e no pé."). Há também leitura em voz alta opcional, usando a síntese de voz que estiver disponível no navegador, sem disparo automático.

As opções são apresentadas em grupos (cabeça/rosto, pescoço/tronco, braços/mãos, pernas/pés), com cartões grandes e estados selecionados acessíveis por teclado e toque. A seleção e as mensagens ficam apenas no estado temporário da página: **não são salvas no navegador, banco ou enviadas ao servidor**. A função não diagnostica nem avalia a gravidade da dor. As imagens são símbolos ilustrativos provisórios e devem ser avaliadas com os profissionais do AEE e usuários de CAA antes do uso com crianças. Se a criança relatar dor, um adulto responsável deve acompanhar a situação.

## Identidade visual — protótipos de alta fidelidade

O layout foi alinhado às referências visuais de 20, 26 e 28 de outubro de 2026: roxo/violeta, lilás e acentos azul-claro, amarelo, verde e rosa; Poppins para títulos e Nunito para textos/comandos. Foi redesenhado o menu lateral com logo de cérebro e ícones consistentes, a tela de boas-vindas ilustrada, cartões pastel, botões e elementos de atividade. O menu inclui controles funcionais de **texto maior** e **redução de animações**, além do suporte à preferência do sistema operacional para movimento reduzido. As fontes são carregadas do Google Fonts quando há conexão; permanecem fontes alternativas em caso de falha de rede. O visual é inspirado nos protótipos, não uma reprodução pixel a pixel das imagens estáticas. Antes de oferecer à escola, validar legibilidade, contrastes e usabilidade com os profissionais.
