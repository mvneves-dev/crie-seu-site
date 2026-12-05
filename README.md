# Gerador de Sites

> **Aplicação online:** [https://mvneves-dev.github.io/crie-seu-site/](https://mvneves-dev.github.io/crie-seu-site/)

Crie uma página comercial editável a partir de um briefing, visualize o resultado e exporte um arquivo HTML pronto para hospedar.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-CDN-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## O problema e a solução

Negócios pequenos precisam de uma presença digital simples, mas começar do zero em uma ferramenta de design ou desenvolvimento pode exigir tempo e conhecimento que nem sempre estão disponíveis. Também é fácil deixar informações importantes — como contato, oferta, perguntas frequentes e identidade visual — de fora da primeira versão.

O Gerador de Sites transforma respostas a um breve questionário em uma página comercial inicial com seções, textos e chamada para WhatsApp. A geração é feita por modelos locais determinísticos por tipo de negócio; não usa IA ou API. O conteúdo pode ser ajustado, visualizado em tamanhos de celular e computador e baixado como HTML. A hospedagem e a publicação são etapas manuais, fora da aplicação.

## Arquitetura e decisões técnicas

- **Local-first:** sites e marcador de demonstração são persistidos no `localStorage` por `src/nucleo.ts`. `db.observar` e `StorageEvent` atualizam a lista quando os dados mudam em outra aba da mesma origem.
- **Geração determinística:** `src/lib/gerador.ts` combina respostas com modelos predefinidos por nicho, tom e paleta. Não há chamada a LLM, conector externo ou envio automático.
- **Separação por responsabilidade:** tipos ficam em `src/lib/tipos.ts`; modelos e paletas em `src/lib/gerador.ts`; renderização/exportação em `src/lib/html.ts`; o hook de persistência e CRUD fica em `src/lib/useSites.ts`; telas e componentes estão em `src/telas/` e `src/components/`.
- **Prévia por documento:** o editor monta o HTML localmente e o exibe em um `iframe` usando `srcDoc`. Textos fornecidos pelo usuário são escapados antes de entrar no documento exportado.
- **Entrega portátil:** a página exportada inclui seus estilos no próprio HTML. Ela não é publicada automaticamente; cabe à pessoa revisar os textos, substituir depoimentos de exemplo e escolher uma hospedagem.
- **Sem credenciais externas:** este projeto não usa API nem precisa de chave. O arquivo `.env.example` existe para deixar essa decisão explícita, não para configurar um provedor.

```mermaid
flowchart LR
    U[Pessoa empreendedora] --> Form[Questionário de briefing]
    Form --> Templates[Modelos por nicho, tom e paleta]
    Templates --> Conteudo[Conteúdo inicial editável]
    Conteudo --> Editor[Editor de texto e visual]
    Editor --> Preview[Prévia responsiva em iframe]
    Editor --> Store[(localStorage)]
    Store -->|StorageEvent| Lista[Lista de sites em outras abas]
    Editor --> HTML[HTML com CSS embutido]
    HTML --> Download[Download local]
    Download --> Hosting[Hospedagem manual]
    Conteudo --> WhatsApp[Link wa.me preparado]
```

## Funcionalidades e fluxos principais

| Área | O que entrega |
| --- | --- |
| **Meus sites** | Lista sites salvos, busca por nome quando há mais de três, abre a edição e remove registros ou exemplos. |
| **Novo site** | Questionário em três etapas para negócio, nicho, cidade, WhatsApp, público, diferencial, oferta, tom e cor. |
| **Ver site** | Prévia em formato de celular ou computador, atualizada com as alterações no editor. |
| **Textos** | Edição de título, frase de apoio, vantagens, apresentação, etapas, depoimentos, perguntas frequentes e chamada final; permite copiar cada bloco. |
| **Visual** | Ajuste de nome, cidade, WhatsApp, paleta, nicho e tom; permite gerar novamente os textos a partir dos modelos locais. |
| **Levar** | Checklist de conteúdo, botão para testar o link do WhatsApp, copiar o HTML ou baixar a página como arquivo `.html`. |

### Fluxo de criação

1. Informe o negócio, nicho e cidade.
2. Adicione telefone de WhatsApp, público, diferencial e oferta, se aplicáveis.
3. Escolha um tom e uma cor; a aplicação monta a primeira versão a partir do catálogo local de textos.
4. Revise a prévia, ajuste os campos e salve as alterações.
5. Confira o checklist, substitua ou remova depoimentos marcados como `[Exemplo]` e baixe o HTML.
6. Publique o arquivo em uma hospedagem escolhida por você. O botão de WhatsApp abre uma conversa preparada, não envia mensagens.

O conteúdo inicial é um ponto de partida, não uma validação das afirmações comerciais. Revise textos, ofertas, depoimentos e informações de contato antes de publicar.

## Stack tecnológica

| Tecnologia | Versão / papel | Justificativa |
| --- | --- | --- |
| React | 18.3.1 | Componentes, estado e composição da interface. |
| TypeScript | 5.6.3 | Modelos de briefing, conteúdo e site. |
| Vite | 5.4.19 | Servidor de desenvolvimento e build de produção. |
| Tailwind CSS | CDN | Classes utilitárias carregadas pelo `index.html` da aplicação. |
| lucide-react | 0.462.0 | Ícones de navegação e ações. |
| date-fns | 3.6.0 | Formatação da data de criação na lista. |
| localStorage / StorageEvent | Navegador | Persistência local e atualização entre abas. |
| Blob / URL / iframe | APIs do navegador | Download e prévia da página HTML gerada. |

## Estrutura do projeto

```text
src/
├── components/
│   └── Campo.tsx          # Campo de formulário compartilhado
├── lib/
│   ├── gerador.ts         # Modelos locais por nicho, tons e paletas
│   ├── html.ts            # Prévia, link WhatsApp e exportação HTML
│   ├── tipos.ts           # Briefing, conteúdo e site
│   └── useSites.ts        # Carregamento, CRUD e exemplos
├── telas/
│   ├── Entrevista.tsx     # Questionário inicial
│   ├── Lista.tsx          # Sites salvos
│   ├── Editor.tsx         # Prévia e navegação da edição
│   ├── EditorTextos.tsx   # Campos de conteúdo
│   ├── EditorVisual.tsx   # Dados, tom e paleta
│   └── Publicar.tsx       # Checklist e exportação
├── App.tsx                # Navegação principal
├── main.tsx               # Entrada React
└── nucleo.ts              # Persistência local e arquivos
```

## Como executar localmente

Requisitos: Node.js e npm.

```powershell
git clone <URL_DO_REPOSITORIO>
Set-Location crie-seu-site
npm install
npm run dev
```

Para validar a versão de produção e a tipagem:

```powershell
npm run build
npx tsc --noEmit
```

Não é necessário configurar `.env`, chaves ou serviços externos. Para distribuir o resultado, use **Levar → Baixar o site** e publique o HTML manualmente em uma hospedagem.

## Roadmap

1. Adicionar testes para os modelos por nicho e para a geração/escape do HTML.
2. Permitir exportar também um pacote com assets e instruções de hospedagem.
3. Incluir campos de domínio, metadados sociais e prévia de compartilhamento.
4. Avaliar persistência remota opcional para equipes que precisem sincronizar sites entre dispositivos.
