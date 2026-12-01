class Solution {
    public int deleteAndEarn(int[] nums) {
        int maxVal = 0;
        for (int x : nums) {
            if (x > maxVal) {
                maxVal = x;
            }
        }

        long[] points = new long[maxVal + 1];
        for (int x : nums) {
            points[x] += x;
        }

        long prev2 = 0L;
        long prev1 = 0L;

        for (int v = 1; v <= maxVal; v++) {
            long curr = Math.max(prev1, prev2 + points[v]);
            prev2 = prev1;
            prev1 = curr;
        }

        return (int) prev1;
    }
}