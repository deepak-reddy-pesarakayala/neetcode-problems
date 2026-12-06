var Solution = function() {};

Solution.prototype.longestStrChain = function(words) {
    words.sort((a, b) => a.length - b.length);

    const dp = new Map();
    let result = 1;

    for (const word of words) {
        let best = 1;

        for (let i = 0; i < word.length; i++) {
            const prev = word.slice(0, i) + word.slice(i + 1);
            best = Math.max(best, (dp.get(prev) || 0) + 1);
        }

        dp.set(word, Math.max(dp.get(word) || 0, best));
        result = Math.max(result, dp.get(word));
    }

    return result;
};