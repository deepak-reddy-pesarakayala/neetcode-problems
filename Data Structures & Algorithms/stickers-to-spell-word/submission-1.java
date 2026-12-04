class Solution {
    private static final int INF = 1_000_000_000;

    public int minStickers(String[] stickers, String target) {
        int m = target.length();
        int sLen = stickers.length;

        int[][] counts = new int[sLen][26];
        for (int i = 0; i < sLen; i++) {
            for (int j = 0; j < stickers[i].length(); j++) {
                counts[i][stickers[i].charAt(j) - 'a']++;
            }
        }

        int fullMask = (1 << m) - 1;
        int[] dp = new int[1 << m];
        java.util.Arrays.fill(dp, -1);
        dp[fullMask] = 0;

        int ans = dfs(0, fullMask, target, counts, dp);
        return ans >= INF ? -1 : ans;
    }

    private int dfs(int mask, int fullMask, String target, int[][] counts, int[] dp) {
        if (dp[mask] != -1) {
            return dp[mask];
        }

        int m = target.length();
        int firstMissing = 0;
        while (firstMissing < m && ((mask >> firstMissing) & 1) == 1) {
            firstMissing++;
        }
        char neededChar = target.charAt(firstMissing);
        int neededIdx = neededChar - 'a';

        int best = INF;
        for (int[] stickerCount : counts) {
            if (stickerCount[neededIdx] == 0) {
                continue;
            }

            int[] avail = stickerCount.clone();
            int nextMask = mask;

            for (int i = 0; i < m; i++) {
                if (((nextMask >> i) & 1) == 0) {
                    int idx = target.charAt(i) - 'a';
                    if (avail[idx] > 0) {
                        avail[idx]--;
                        nextMask |= (1 << i);
                    }
                }
            }

            if (nextMask != mask) {
                int sub = dfs(nextMask, fullMask, target, counts, dp);
                if (sub < INF && 1 + sub < best) {
                    best = 1 + sub;
                }
            }
        }

        dp[mask] = best;
        return best;
    }
}