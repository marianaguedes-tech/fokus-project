# ⏱️ Fokus — Timer Pomodoro e Gerenciador de Tarefas

O **Fokus** é uma aplicação web de produtividade desenvolvida com base na técnica Pomodoro, que consiste em alternar períodos de concentração com intervalos de descanso.

A aplicação combina um cronômetro com diferentes modos de utilização, gerenciamento de tarefas, música e notificações, oferecendo recursos para auxiliar na organização da rotina de estudos e trabalho.

## 🚧 Status do Projeto

✅ Projeto concluído.

## ⚙️ Funcionalidades

### ⏱️ Cronômetro Pomodoro
- **Modo foco:** 25 minutos de concentração.
- **Descanso curto:** 5 minutos.
- **Descanso longo:** 15 minutos.
- Iniciar, pausar e reiniciar o cronômetro.
- Atualização do título da aba com o tempo restante e o modo atual.
- Cálculo do tempo restante com base no horário final, mantendo a contagem mais precisa mesmo quando a aba fica em segundo plano.
- Atalhos de teclado: `Espaço` para iniciar ou pausar e `R` para reiniciar.

### 🔔 Notificações e áudio
- Notificação do navegador ao finalizar um ciclo.
- Identificação do modo concluído e da tarefa em andamento na notificação.
- Reprodução de áudio ao finalizar o cronômetro.

### 📝 Gerenciamento de tarefas
- Adicionar, editar e excluir tarefas.
- Marcar tarefas como concluídas ou pendentes.
- Selecionar uma tarefa para acompanhar durante o período de foco.
- Limpar tarefas concluídas ou remover todas as tarefas.
- Armazenamento das tarefas no `localStorage`, mantendo os dados após atualizar a página.

### 🎨 Interface
- Layout responsivo para diferentes tamanhos de tela.
- Interface intuitiva e organizada.
- Recursos de acessibilidade, como atributos ARIA e identificação de controles.

## 🖥️ Demonstração da Aplicação

Acesse a aplicação para conhecer suas funcionalidades:

🔗 [Visualizar Fokus](https://fokus-project-flax.vercel.app/)

## 🚀 Acesso ao Projeto

Para executar o projeto localmente, clone o repositório:

```bash
git clone https://github.com/marianaguedes-tech/fokus-project.git
```

Acesse a pasta:

```bash
cd fokus-project
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, acesse o endereço disponibilizado pelo Vite no terminal.

## 💻 Tecnologias Utilizadas

- **HTML5:** estruturação semântica e acessibilidade.
- **CSS3:** estilização, layout e responsividade.
- **JavaScript:** manipulação do DOM, eventos, funções, temporizadores e lógica da aplicação.
- **LocalStorage:** armazenamento local das tarefas.
- **Web Notifications API:** notificações do navegador.
- **Web Audio API:** reprodução de áudio por meio do objeto `Audio`.
- **Google Fonts:** tipografia Montserrat e Unbounded.
- **Vite:** ambiente de desenvolvimento e build.
- **Git e GitHub:** versionamento e hospedagem do código.
- **Vercel:** deploy da aplicação.

## 👩‍💻 Autora

Desenvolvido por **Mariana Guedes**.

- **GitHub:** [@marianaguedes-tech](https://github.com/marianaguedes-tech)
- **LinkedIn:** [Mariana Guedes](https://www.linkedin.com/in/mariana-guedes-/)

---

⭐ Se este projeto foi útil ou interessante, deixe uma estrela no repositório!
