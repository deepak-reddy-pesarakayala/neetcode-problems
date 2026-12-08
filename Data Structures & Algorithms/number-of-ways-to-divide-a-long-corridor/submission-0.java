class Solution {
    private static final long MOD = 1_000_000_007L;

    public int numberOfWays(String corridor) {
        int n = corridor.length();
        long ways = 1L;
        int seatCount = 0;
        int prevSeatIdx = -1;

        for (int i = 0; i < n; i++) {
            if (corridor.charAt(i) == 'S') {
                seatCount++;
                if (seatCount >= 3 && seatCount % 2 == 1) {
                    long choices = i - prevSeatIdx;
                    ways = (ways * choices) % MOD;
                }
                prevSeatIdx = i;
            }
        }

        if (seatCount == 0 || (seatCount & 1) == 1) {
            return 0;
        }

        return (int) ways;
    }
}