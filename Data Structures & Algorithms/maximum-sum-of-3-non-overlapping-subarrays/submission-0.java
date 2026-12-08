class Solution {
    public int[] maxSumOfThreeSubarrays(int[] nums, int k) {
        int n = nums.length;
        int numWindows = n - k + 1;
        long[] wSum = new long[numWindows];

        long curr = 0L;
        for (int i = 0; i < n; i++) {
            curr += nums[i];
            if (i >= k) {
                curr -= nums[i - k];
            }
            if (i >= k - 1) {
                wSum[i - k + 1] = curr;
            }
        }

        int[] bestLeft = new int[numWindows];
        int bestIdx = 0;
        for (int i = 0; i < numWindows; i++) {
            if (wSum[i] > wSum[bestIdx]) {
                bestIdx = i;
            }
            bestLeft[i] = bestIdx;
        }

        long bestPairSum = -1L;
        int bestI = 0;
        int bestJ = k;
        long maxTotal = -1L;
        int[] ans = new int[3];

        int j = k;
        for (int l = 2 * k; l < numWindows; l++) {
            while (j <= l - k) {
                int i = bestLeft[j - k];
                long pairSum = wSum[i] + wSum[j];
                if (pairSum > bestPairSum) {
                    bestPairSum = pairSum;
                    bestI = i;
                    bestJ = j;
                }
                j++;
            }

            long total = bestPairSum + wSum[l];
            if (total > maxTotal) {
                maxTotal = total;
                ans[0] = bestI;
                ans[1] = bestJ;
                ans[2] = l;
            }
        }

        return ans;
    }
}