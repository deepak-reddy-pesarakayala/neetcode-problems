var Solution = function() {};

Solution.prototype.minStickers = function(stickers, target) {
    const memo = new Map();
    memo.set("", 0);

    const stickerCounts = stickers.map(sticker => {
        const count = Array(26).fill(0);

        for (const ch of sticker) {
            count[ch.charCodeAt(0) - 97]++;
        }

        return count;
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
        let answer = Infinity;

        for (const sticker of stickerCounts) {
            if (sticker[first] === 0) continue;

            let next = "";

            for (let i = 0; i < 26; i++) {
                const left = targetCount[i] - sticker[i];

                if (left > 0) {
                    next += String.fromCharCode(97 + i).repeat(left);
                }
            }

            const sub = dfs(next);

            if (sub !== -1) {
                answer = Math.min(answer, sub + 1);
            }
        }

        memo.set(remaining, answer === Infinity ? -1 : answer);
        return memo.get(remaining);
    };

    return dfs(target);
};