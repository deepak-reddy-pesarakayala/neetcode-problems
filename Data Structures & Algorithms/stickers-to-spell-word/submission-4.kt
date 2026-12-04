class Solution {
    fun minStickers(stickers: Array<String>, target: String): Int {
        val n = target.length
        val size = 1 shl n
        val dp = IntArray(size) { Int.MAX_VALUE }
        dp[0] = 0

        val stickerCounts = stickers.map { sticker ->
            IntArray(26).also { count ->
                for (ch in sticker) {
                    count[ch - 'a']++
                }
            }
        }

        for (mask in 0 until size) {
            if (dp[mask] == Int.MAX_VALUE) continue

            for (sticker in stickerCounts) {
                var nextMask = mask
                val remaining = sticker.copyOf()

                for (i in 0 until n) {
                    if ((nextMask and (1 shl i)) == 0) {
                        val ch = target[i] - 'a'

                        if (remaining[ch] > 0) {
                            remaining[ch]--
                            nextMask = nextMask or (1 shl i)
                        }
                    }
                }

                if (nextMask != mask) {
                    dp[nextMask] = minOf(dp[nextMask], dp[mask] + 1)
                }
            }
        }

        return if (dp[size - 1] == Int.MAX_VALUE) -1 else dp[size - 1]
    }
}