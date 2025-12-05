# Trabalho ABP - Front-end

Portabilidade da aplicação Pomodoro para React.

**Repositório:** https://github.com/Tecleino/trabalho-de-front-end

## Funcionalidades Implementadas

### Relógio Digital
- Exibição da hora atual em tempo real (HH:MM:SS)
- Atualização automática a cada segundo usando useState e useEffect

### Timer Pomodoro
- Pomodoro: 25 minutos
- Pausa Curta: 5 minutos
- Pausa Longa: 15 minutos
- Controles: Iniciar, Pausar e Finalizar

### Lista de Tarefas
- Adicionar, editar e deletar tarefas
- Marcar como concluída
- Ocultar tarefas finalizadas

## Tecnologias

- React 19.1.1
- Vite 7.1.7
- easytimer.js 4.6.0

## Pré-requisitos

- Node.js (versão 16 ou superior)
- npm

## Como Instalar e Executar

Clone o repositório:

```bash
git clone https://github.com/Tecleino/trabalho-de-front-end.git
cd trabalho-de-front-end
npm install
npm run dev
```

A aplicação estará disponível em http://localhost:5173

## Estrutura do Projeto

```
src/
├── components/
│   ├── button.jsx
│   ├── timer.jsx
│   ├── digitalclock.jsx
│   └── tasklist.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Implementação

### Componentização
A aplicação foi dividida em componentes reutilizáveis:
- Button: componente genérico de botão
- Timer: exibição do tempo
- DigitalClock: relógio em tempo real
- TaskList: gerenciamento de tarefas

### Gerenciamento de Estado
Utilizei React Hooks para gerenciar o estado:
- useState: estado do timer, tarefas e filtros
- useEffect: efeitos colaterais (relógio e timer)
- useRef: referência do timer sem causar re-renderizações

### Estilização
Os estilos foram replicados da aplicação original usando CSS com classes semânticas.

## Referências

Aplicação original: https://github.com/lucasbeskow/clock

Trabalho desenvolvido para a disciplina de Front-end - ABP
