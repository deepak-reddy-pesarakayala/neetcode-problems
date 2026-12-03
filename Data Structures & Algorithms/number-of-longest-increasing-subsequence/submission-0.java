class Solution {
    public int findNumberOfLIS(int[] nums) {
        int n = nums.length;
        int[] len = new int[n];
        int[] cnt = new int[n];
        int maxLen = 1;

        for (int i = 0; i < n; i++) {
            len[i] = 1;
            cnt[i] = 1;

            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    int candidateLen = len[j] + 1;
                    if (candidateLen > len[i]) {
                        len[i] = candidateLen;
                        cnt[i] = cnt[j];
                    } else if (candidateLen == len[i]) {
                        cnt[i] += cnt[j];
                    }
                }
            }

            if (len[i] > maxLen) {
                maxLen = len[i];
            }
        }

        int total = 0;
        for (int i = 0; i < n; i++) {
            if (len[i] == maxLen) {
                total += cnt[i];
            }
        }

        return total;
    }
}