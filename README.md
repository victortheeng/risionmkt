# Rision Studio V7 — Cloud

Projeto HTML estático já configurado com a URL base e chave publishable do Supabase. Não há senha nem chave administrativa no código. O banco deve conter as tabelas e políticas do setup.sql (já executado pelo proprietário). Não execute novamente se já estiver criado.

1. Exporte o backup da V6 **antes** de atualizar, se tiver registros a preservar.
2. Extraia o ZIP e envie a pasta `rision-studio-v7` (contém index.html) ao projeto Netlify existente em Drop new files. Não crie novo projeto.
3. Abra o site atualizado, entre com o e-mail e senha criados em Authentication > Users. O usuário precisa estar em rision_members.
4. Na primeira entrada, se o banco estiver vazio, o planejamento inicial V6 é salvo automaticamente. Para migrar registros anteriores, importe o JSON em Configurações somente uma vez, pois a importação substitui o workspace inteiro.
5. Confirme “Salvo na nuvem” antes de fechar. Teste em outro navegador/dispositivo. A consulta automática ocorre aproximadamente a cada 12 segundos quando não há edição ou envio em andamento.
6. Só após testar, altere a visibilidade Netlify para Public. O endereço ficará acessível, mas o conteúdo do banco requer autenticação e autorização.

Para outra pessoa, crie uma conta em Authentication > Users e insira seu user_id em rision_members. Todos os membros têm acesso de edição ao workspace único. Não há cadastro público na interface.

Em conflitos, a aplicação não sobrescreve a versão remota: exporte o backup antes de recarregar. Não existe mesclagem automática. Rascunhos pendentes são mantidos no navegador por usuário; evite dispositivos compartilhados. Não há armazenamento de arquivos de mídia, apenas seus links. O plano gratuito tem limites. A conexão real não foi validada sem credenciais do usuário.
