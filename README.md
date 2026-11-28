<div align="center">

# ☀ RISION STUDIO

**Marketing Management & Analytics**

Planejamento editorial · Organização · Inteligência de marketing

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-12533E?style=for-the-badge&logo=supabase&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00AD9F?style=for-the-badge&logo=netlify&logoColor=white)

</div>

## Sobre o projeto

O Rision Studio é uma plataforma de gestão de marketing desenvolvida para centralizar a operação digital da Rision Solar, empresa do setor fotovoltaico. O projeto reúne planejamento de conteúdo, gestão de atividades e análise de desempenho em um ambiente integrado, com foco em organização, produtividade e decisões orientadas por dados.

## Funcionalidades da versão 7.0

| Módulo | Funcionalidade |
|---|---|
| Dashboard | Indicadores operacionais, agenda, progresso e pendências |
| Calendário | Planejamento editorial, filtros por formato e oportunidades comemorativas |
| Publicações | Gestão de Stories, Reels e Posts em Kanban ou cartões |
| Tarefas | Quadro independente com prioridades, prazos e responsáveis |
| Banco de ideias | Referências e sugestões para novos conteúdos |
| Métricas | Avaliações por publicação e histórico de desempenho |
| Inteligência | Comparações e recomendações baseadas nos dados registrados |
| Identidade visual | Paletas e orientações para criação de conteúdo |
| Cloud | Login, armazenamento compartilhado e sincronização |

A interface utiliza verde e branco, textura quadriculada discreta, tipografia Inter e efeitos de vidro em CSS. O calendário gera 53 oportunidades anuais por regras de recorrência. As métricas são inseridas manualmente; não existe integração automática com a API do Instagram.

## Arquitetura

```mermaid
flowchart LR
  U[Usuário autorizado] --> N[Interface web / Netlify]
  N --> A[Supabase Auth]
  N --> D[(PostgreSQL / Supabase)]
  A --> D
```

Aplicação estática em HTML, CSS e JavaScript modular, sem etapa de compilação. O banco utiliza Row Level Security (RLS), autenticação e uma lista de membros autorizados. O controle de revisão protege contra sobrescritas simultâneas; conflitos não são mesclados automaticamente.

## Execução local

Após adicionar os arquivos da versão 7 ao repositório:

```bash
git clone https://github.com/victortheeng/risionmkt.git
cd risionmkt
python -m http.server 8000
```

Abra `http://127.0.0.1:8000`. No Windows, também é possível utilizar `INICIAR.bat`.

Para executar os testes de lógica, com Node.js instalado:

```bash
node tests.mjs
```

## Hospedagem e banco de dados

O projeto utiliza Netlify para hospedagem e Supabase para autenticação e persistência. Para uma instalação independente, configure seu próprio projeto Supabase, execute `setup.sql` uma única vez, ajuste a URL e a chave pública em `cloud.mjs` e autorize os usuários em `rision_members`.

Nunca publique senhas, chaves administrativas, tokens de sessão ou backups com dados reais. O acesso ao código não concede acesso ao workspace da empresa.

## Histórico de evolução

- **V1–V3:** estrutura editorial, dashboard e organização visual.
- **V4–V5:** Kanban, prioridades, métricas por publicação e calendário de oportunidades.
- **V6:** simplificação dos formatos e expansão do calendário.
- **V7:** autenticação, armazenamento em nuvem e sincronização.

## Roadmap

- Relatórios semanais consolidados.
- Aprimoramento da análise de desempenho.
- Biblioteca de arquivos e referências.
- Melhorias contínuas de acessibilidade e usabilidade.

---

Projeto desenvolvido para a operação de marketing da **Rision Solar**.

Repositório público para apresentação do projeto. O ambiente operacional é restrito a usuários autorizados. Nenhuma licença de código aberto foi definida.
