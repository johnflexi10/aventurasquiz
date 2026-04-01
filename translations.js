const LANGUAGE_STORAGE_KEY = 'quizAdventureLanguage';

const translations = {
    pt: {
        gameTitle: 'Aventura Quiz',
        gameSubtitle: 'Explore, aprenda e avance com conhecimento!<br>Encontre caixas, responda perguntas e chegue à saída!',
        languageLabel: 'Idioma',
        startButton: 'Iniciar Aventura',
        scoreLabel: 'Pontuação',
        levelLabel: 'Nível',
        doorsLabel: 'Portas',
        jokersLabel: 'Coringas',
        timerLabel: 'Tempo',
        timeUnit: 's',
        questionBoxTitle: 'Caixa de Pergunta',
        questionPlaceholder: 'Texto da pergunta aqui?',
        goldenTitle: 'Caixa Dourada!',
        goldenHint: 'Responda corretamente para ganhar pontos extras!',
        jokerTitle: 'Caixa Coringa!',
        jokerHint: 'Escolha uma ajuda ou responda para ganhar pontos normais',
        jokerOptionFifty: '50:50 (Remover 2 erradas)',
        jokerOptionSkip: 'Pular Pergunta',
        jokerOptionHint: 'Receber Dica',
        logicTitle: 'Desafio Lógico',
        logicHint: 'Resolva este enigma para passar!',
        logicPlaceholder: 'Pergunta lógica aqui?',
        trapTitle: 'Desafio da Armadilha',
        trapHint: 'Complete a palavra faltando para liberar a passagem.',
        trapPlaceholder: 'Desafio de completar aqui?',
        trapInputPlaceholder: 'Digite sua resposta',
        trapSubmit: 'Enviar',
        mandatoryTitle: 'Desafio Obrigatório',
        mandatoryHint: 'Você PRECISA responder corretamente para continuar!',
        riddleTitle: 'Hora da Charada',
        riddleHint: 'Resolva esta charada para ganhar bônus!',
        riddlePlaceholder: 'Charada aqui?',
        levelCompleteTitle: 'Nível Concluído!',
        timeBonusLabel: 'Bônus de Tempo',
        categoryPrefix: 'Tema',
        categoryGeography: 'Geografia',
        categoryScience: 'Ciência',
        categoryHistory: 'História',
        categorySports: 'Esportes',
        categoryArts: 'Artes',
        categoryNature: 'Natureza',
        categoryMath: 'Matemática',
        categoryGeneral: 'Variedades',
        categoryLogic: 'Lógica',
        categoryComplete: 'Desafio',
        nextLevelButton: 'Próximo Nível',
        gameOverTitle: 'Fim de Jogo',
        gameOverMessage: 'Você falhou no desafio final!<br>Todos os portões se fecharam...<br>Você voltou para o começo!',
        restartButton: 'Voltar ao Nível 1',
        controlsHint: 'Use WASD ou as setas para mover • Encontre e desbloqueie caixas respondendo perguntas',
        exitLabel: 'SAÍDA',
        notifTrap: 'Cuidado com as armadilhas!',
        notifTrapSolved: 'Armadilha removida! Caminho liberado.',
        notifTrapWrong: 'Resposta errada. Tente novamente.',
        notifUnlockDoors: 'Desbloqueie todas as portas primeiro! ({open}/{total})',
        notifWrong: 'Resposta errada! Tente novamente mais tarde.',
        notifGoldenWin: 'DOURADA! +{bonus} pontos!',
        notifGoldenLose: 'Falhou na caixa dourada! Sem bônus.',
        notifJokerWin: 'Coringa ganho! Agora você tem {count} coringas!',
        notifJokerLose: 'Falhou na caixa coringa! Tente outra.',
        notifLogicWin: 'Desafio lógico resolvido! +500 pontos!',
        notifMandatoryWin: 'Desafio obrigatório concluído! +200 pontos!',
        notifMandatoryLose: 'ERRADO! Você NÃO pode passar! Tente de novo...',
        notifGameComplete: 'JOGO CONCLUÍDO! Você virou mestre do quiz!',
        notifTimeUp: 'O tempo acabou! Fim de jogo!',
        notifGenerationFail: 'Não foi possível gerar uma fase válida. Reiniciando...',
        jokerHelpFifty: '50:50 usado! Duas respostas erradas foram removidas!',
        jokerHelpSkip: 'PULAR usado! Responda qualquer coisa para ganhar pontos!',
        jokerHelpHint: 'DICA: A resposta começa com "{letter}"'
    }
};

// Banco de perguntas em PT-BR (usado diretamente, sem mapeamento)
const localizedQuestionText = {};

function getTranslation(lang, key, params = {}) {
    const t = translations['pt'];
    let text = t[key] || key;
    Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
    });
    return text;
}

function localizeDataset(dbName, dataset, lang) {
    // Retorna o dataset diretamente pois já está em PT-BR
    return dataset;
}
