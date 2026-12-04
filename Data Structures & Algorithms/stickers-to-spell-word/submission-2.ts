var Solution = function() {};

Solution.prototype.minStickers = function(stickers, target) {
    const memo = new Map();
    memo.set("", 0);

    const counts = stickers.map(sticker => {
        const arr = Array(26).fill(0);

        for (const ch of sticker) {
            arr[ch.charCodeAt(0) - 97]++;
        }

        return arr;
    });

    const dfs = (remaining) => {
        if (memo.has(remaining)) {
            return memo.get(remaining);
        }

        const targetCount = Array(26).fill(0);

        for (const ch of remaining) {
            targetCount[ch.charCodeAt(0) - 97]++;
        }

        const first = remaining.charCodeAt(0) - 97;
        let min = Infinity;

        for (const sticker of counts) {
            if (sticker[first] === 0) continue;

            let next = "";

            for (let i = 0; i < 26; i++) {
                const diff = targetCount[i] - sticker[i];

                if (diff > 0) {
                    next += String.fromCharCode(i + 97).repeat(diff);
                }
            }

            const result = dfs(next);

            if (result !== -1) {
                min = Math.min(min, result + 1);
            }
        }

        const answer = min === Infinity ? -1 : min;
        memo.set(remaining, answer);

        return answer;
    };

    return dfs(target);
};
