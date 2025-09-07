document.addEventListener('DOMContentLoaded', () => {
    const stringInput = document.getElementById('stringInput');
    const doButton = document.getElementById('doButton');
    const lengthOutput = document.getElementById('lengthOutput');
    const uppercaseOutput = document.getElementById('uppercaseOutput');
    const lowercaseOutput = document.getElementById('lowercaseOutput');
    const middleCharOutput = document.getElementById('middleCharOutput');
    const wordsCountOutput = document.getElementById('wordsCountOutput');
    const vowelsCountOutput = document.getElementById('vowelsCountOutput');
    const consonantsCountOutput = document.getElementById('consonantsCountOutput');
    const camelCaseOutput = document.getElementById('camelCaseOutput');

    doButton.addEventListener('click', performStringOperations);
    stringInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performStringOperations();
        }
    });

    function performStringOperations() {
        const inputString = stringInput.value;

        
        lengthOutput.textContent = inputString.length;

        
        uppercaseOutput.textContent = inputString.toUpperCase();

        
        lowercaseOutput.textContent = inputString.toLowerCase();

        
        middleCharOutput.textContent = getMiddleCharacter(inputString);


        wordsCountOutput.textContent = countWords(inputString);

      
        const { vowels, consonants } = countVowelsAndConsonants(inputString);
        vowelsCountOutput.textContent = vowels;

        
        consonantsCountOutput.textContent = consonants;

    
        camelCaseOutput.textContent = toCamelCase(inputString);
    }

    
    function getMiddleCharacter(str) {
        const length = str.length;
        if (length === 0) {
            return "";
        } else if (length % 2 === 0) {
      
            return str.substring(length / 2 - 1, length / 2 + 1);
        } else {
        
            return str.charAt(Math.floor(length / 2));
        }
    }

    function countWords(str) {
        const matches = str.trim().match(/\b\w+\b/g);
        return matches ? matches.length : 0;
    }

    function countVowelsAndConsonants(str) {
        const cleanedStr = str.toLowerCase().replace(/[^a-z]/g, ''); 
        let vowels = 0;
        let consonants = 0;
        const vowelChars = 'aeiou';

        for (let char of cleanedStr) {
            if (vowelChars.includes(char)) {
                vowels++;
            } else {
                consonants++;
            }
        }
        return { vowels, consonants };
    }

    function toCamelCase(str) {
        const words = str.replace(/[^a-zA-Z0-9\s]/g, '').split(' '); 
        
        if (words.length === 0) return "";

        let camelCased = words[0].toLowerCase(); 
        for (let i = 1; i < words.length; i++) {
            if (words[i].length > 0) {
                camelCased += words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
            }
        }
        return camelCased;
    }
});
