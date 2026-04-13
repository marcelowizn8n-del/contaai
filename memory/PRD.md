# Story Builder App - PRD (Product Requirements Document)

## Visão Geral
Aplicativo móvel educacional (EdTech) para crianças de 6 a 10 anos que utiliza a pedagogia "Arte Primeiro" para ensinar storytelling através de um arco narrativo guiado de 3 atos.

## Stack Tecnológico
- **Frontend**: Expo SDK 54 + React Native + expo-router
- **Backend**: FastAPI + MongoDB (motor async driver)
- **Estado**: React Context (local-first, sem autenticação no MVP)
- **Design System**: Purple Creative (#7C3AED), Yellow Solar (#FBBF24), Blue Trust (#3B82F6)

## Funcionalidades Implementadas (MVP - Fase 1)

### Tela 1: Galeria de Arte (Home)
- Grid horizontal de 6 personagens com emoji avatars
- Grid horizontal de 6 cenários com fotos Unsplash
- Seleção visual com borda amarela e badge de check
- Botão "Começar" desabilitado até seleção completa
- Card resumo mostrando personagem + cenário selecionados

### Tela 2: Construtor Ato 1 (Início)
- Exibição da imagem do cenário selecionado
- Campo de texto grande (22pt) para escrita
- 5 botões pill-shaped de palavras de transição ("Um dia...", "Era uma vez...", etc.)
- Inserção automática de texto ao tocar palavras
- Indicador de progresso (dots: 1/3)

### Tela 3: Construtor Ato 2 (Meio)
- Exibição do personagem selecionado (emoji + cor)
- Palavras de transição de conflito ("De repente...", "Mas então...", etc.)
- Progresso: 2/3

### Tela 4: Construtor Ato 3 (Fim)
- Exibição composta (cenário + personagem)
- Palavras de transição de resolução ("No final...", "E assim...", etc.)
- Botão verde "Ver Minha História!" → Preview
- Progresso: 3/3

### Tela 5: Preview do Livro
- FlatList horizontal com 3 páginas deslizáveis
- Cada página mostra imagem/emoji + texto do ato
- Indicadores de página (dots)
- Botão "Nova História" (reset + volta ao início)

### Backend API
- `GET /api/art-assets` - Lista personagens e cenários
- `POST /api/stories` - Salva história no MongoDB
- `GET /api/stories` - Lista histórias salvas
- `DELETE /api/stories/{id}` - Deleta história

## Princípios de Design
- **Alvos de toque**: Mínimo 56dp (botões), 110x130dp (cards)
- **Tipografia**: 18-22pt para texto infantil, Nunito font
- **Carga cognitiva**: Máximo 6 opções por seção
- **Feedback visual**: Bordas, cores, badges ao selecionar
- **Acessibilidade**: testID em todos elementos interativos
- **Privacidade**: Estado local (sem envio automático à nuvem)

## Dados
- 6 Personagens: Menina Aventureira, Menino Astronauta, Princesa, Robô, Leão, Gato
- 6 Cenários: Floresta, Praia, Castelo, Montanha, Parque, Lago
- 15 Palavras de transição (5 por ato)

## Próximos Passos (Fase 2)
- [ ] Tela 6: Painel dos Pais com Parental Gate (desafio matemático)
- [ ] Autenticação de pais (email/senha)
- [ ] Salvar histórias no MongoDB via Parental Gate
- [ ] Galeria de histórias salvas com visualização/exclusão
- [ ] Modo offline com persistência local
- [ ] Política de privacidade (LGPD/COPPA)

## Enhancement de Negócio Sugerido
- **Modelo Freemium**: Versão gratuita com 3 personagens/cenários. Versão premium desbloqueando todos os assets + personagens customizáveis + temas especiais (Natal, Páscoa, Dia das Crianças). Target: R$ 9,90/mês por família. Potencial de conversão: 15-25% dos usuários ativos.
