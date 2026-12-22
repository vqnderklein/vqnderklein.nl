import {
    getRandomWord,
    createSession,
    getSession,
    deleteSession
} from '../repositories/wordleRepository.js';

export function handleWordGame({ word, row, modus, id }) {
    let wordToGuess;

    if (row === 1) {
        wordToGuess = getRandomWord(modus);
        createSession(id, wordToGuess);
    } else {
        wordToGuess = getSession(id);

        if (!wordToGuess) {
            throw new Error('SESSION_NOT_FOUND');
        }
    }

    const result = compareStrings(wordToGuess, word);

    if (word === wordToGuess) {
        deleteSession(id);

        return {
            status: 'OK',
            guessedCorrectly: 'Y',
            wordToGuess
        };
    }

    if (row >= modus + 1) {
        deleteSession(id);

        return {
            status: 'OK',
            guessedCorrectly: 'O',
            correctWord: wordToGuess
        };
    }

    return {
        status: 'OK',
        guessedCorrectly: 'N',
        information: result
    };
}

function compareStrings(str1, str2) {
    if (typeof str1 !== 'string' || typeof str2 !== 'string') {
        throw new Error('INVALID_WORD_INPUT');
    }

    if (str2.length > str1.length) {
        throw new Error('INVALID_WORD_LENGTH');
    }

    const result = [];
    const freq = {};
    const guessLength = str2.length;

    for (let c of str1) freq[c] = (freq[c] || 0) + 1;

    for (let i = 0; i < guessLength; i++) {
        if (str2[i] === str1[i]) {
            result[i] = `${str2[i]} = #a5d6a7`;
            freq[str2[i]]--;
        }
    }

    for (let i = 0; i < guessLength; i++) {
        if (!result[i]) {
            if (freq[str2[i]] > 0) {
                result[i] = `${str2[i]} = #ffcc80`;
                freq[str2[i]]--;
            } else {
                result[i] = `${str2[i]} = #ef9a9a`;
            }
        }
    }

    return result;
}