# 🏢 Veritas — Gestão de Condomínios

O **Veritas** é um sistema de gerenciamento de condomínios desenvolvido para centralizar e facilitar a comunicação, a organização e o acompanhamento das atividades do ambiente condominial.

A proposta é oferecer uma plataforma intuitiva, na qual moradores, síndicos e profissionais da portaria possam acessar funcionalidades específicas de acordo com seus perfis.

O projeto está atualmente em desenvolvimento, com foco na construção da interface e das funcionalidades do front-end. A integração com o back-end será realizada em uma etapa posterior.

---

## 🎯 Objetivo do Projeto

Desenvolver uma plataforma que facilite a administração condominial, reunindo em um único sistema recursos para gerenciamento de chamados, moradores, assembleias, projetos e entregas.

O Veritas busca tornar os processos do condomínio mais organizados, acessíveis e eficientes.

---

## 👥 Perfis de Acesso

O sistema conta com três perfis principais:

### 🏠 Morador
- Abertura e acompanhamento de chamados.
- Visualização de informações do condomínio.
- Acesso às assembleias.
- Consulta de análises e projetos.
- Cadastro e acompanhamento de entregas aguardadas.
- Visualização das informações das encomendas recebidas pela portaria.
- Acesso ao perfil do usuário.

### 👨‍💼 Síndico
- Gerenciamento e acompanhamento de chamados.
- Visualização dos moradores cadastrados.
- Geração de códigos de convite para cadastro de moradores.
- Organização de assembleias.
- Análise de projetos e acompanhamento de sua execução.
- Acompanhamento das entregas do condomínio.
- Acesso ao painel administrativo.

### 🛎️ Portaria
- Visualização das entregas cadastradas.
- Consulta e filtragem de encomendas.
- Registro das condições em que os pacotes chegaram.
- Envio de fotografias das encomendas recebidas.
- Descrição do estado das encomendas.
- Atualização do status das entregas.

---

## ⚙️ Funcionalidades

### 📋 Gerenciamento de chamados
Permite que moradores registrem solicitações e acompanhem seu andamento. O síndico pode visualizar e gerenciar os chamados do condomínio.

### 📦 Gerenciamento de entregas
O sistema permite que moradores cadastrem encomendas aguardadas, anexando imagens ou comprovantes dos pedidos.

Quando uma encomenda chega à portaria, é possível registrar uma fotografia do pacote e descrever suas condições. Essas informações ficam disponíveis para consulta do morador.

### 🗳️ Assembleias
Área destinada à organização de assembleias e reuniões do condomínio, incluindo a proposta de gerenciamento de votações.

### 📊 Análise de projetos
Área destinada à análise de propostas, consulta de projetos aprovados e acompanhamento de sua execução.

### 🏘️ Gerenciamento de moradores
Funcionalidade voltada ao controle de moradores e à geração de códigos de convite para novos cadastros.

### 👤 Gerenciamento de perfis
O sistema apresenta diferentes áreas e opções de navegação conforme o perfil de acesso selecionado.

---

## 🛠️ Tecnologias Utilizadas

- **Angular** — desenvolvimento da aplicação front-end.
- **TypeScript** — implementação da lógica da aplicação.
- **HTML5** — estruturação das interfaces.
- **CSS3** — estilização e responsividade.
- **Angular Material** — utilização de componentes e ícones da interface.

---

## 🎨 Interface e Responsividade

O Veritas possui uma interface desenvolvida com foco em organização, simplicidade e facilidade de utilização.

O projeto utiliza:
- Layout adaptável para computadores e dispositivos móveis.
- Componentes organizados por funcionalidades.
- Navegação diferenciada conforme o perfil.
- Identidade visual própria.
- Interface com cartões, filtros e áreas de gerenciamento.

---

## 🚀 Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [Angular CLI](https://angular.dev/tools/cli)
- [Git](https://git-scm.com/)

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entrar na pasta do projeto

```bash
cd nome-da-pasta
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar a aplicação

```bash
ng serve
```

### 5. Acessar no navegador

```text
http://localhost:4200
```

---

## 📌 Status do Projeto

🚧 **Em desenvolvimento**

Atualmente, o projeto está concentrado na implementação e nos testes do front-end.

Etapas previstas:
- [x] Estrutura inicial da aplicação.
- [x] Seleção de perfis de acesso.
- [x] Interface de login.
- [x] Estrutura de navegação.
- [x] Interface inicial do morador e do síndico.
- [x] Estrutura inicial do gerenciamento de chamados.
- [x] Estrutura inicial da área de portaria.
- [x] Interface de cadastro e acompanhamento de entregas.
- [ ] Finalização das funcionalidades do front-end.
- [ ] Desenvolvimento e integração do back-end.
- [ ] Implementação de banco de dados.
- [ ] Sistema de autenticação completo.
- [ ] Integração de notificações.
- [ ] Testes e validação geral do sistema.

---

## 🔮 Melhorias Futuras

Entre as melhorias planejadas para o Veritas estão:

- Integração completa com o back-end.
- Armazenamento persistente de dados.
- Autenticação e controle de permissões.
- Notificações sobre atualizações de chamados e entregas.
- Aprimoramento do gerenciamento de assembleias.
- Melhorias no acompanhamento de projetos.
- Testes de funcionamento e segurança.

---

## 📄 Licença

Projeto desenvolvido com finalidade de estudo e desenvolvimento de uma solução de gerenciamento condominial.

---

**Veritas — Gestão do seu condomínio, num só lugar.**
