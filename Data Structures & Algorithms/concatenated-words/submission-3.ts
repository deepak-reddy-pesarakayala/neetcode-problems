class Solution {
    findAllConcatenatedWordsInADict(words: string[]): string[] {
        const wordSet = new Set(words);
        const memo = new Map<string, boolean>();

        const canForm = (word: string): boolean => {
            const dp = new Array(word.length + 1).fill(false);
            dp[0] = true;

            for (let i = 1; i <= word.length; i++) {
                for (let j = 0; j < i; j++) {
                    if (dp[j] && wordSet.has(word.slice(j, i))) {
                        dp[i] = true;
                        break;
                    }
                }
            }

            return dp[word.length];
        };

        const result: string[] = [];

        for (const word of words) {
            wordSet.delete(word);

            if (canForm(word)) {
                result.push(word);
            }

            wordSet.add(word);
        }

        return result;
    }
}