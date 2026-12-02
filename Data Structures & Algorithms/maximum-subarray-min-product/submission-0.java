class Solution {
    private static final long MOD = 1_000_000_007L;

    public int maxSumMinProduct(int[] nums) {
        int n = nums.length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + nums[i];
        }

        long maxProduct = 0L;
        java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();

        for (int i = 0; i <= n; i++) {
            int currVal = (i == n) ? 0 : nums[i];
            while (!stack.isEmpty() && nums[stack.peek()] > currVal) {
                int mid = stack.pop();
                int left = stack.isEmpty() ? -1 : stack.peek();
                long subSum = prefix[i] - prefix[left + 1];
                long product = (long) nums[mid] * subSum;
                if (product > maxProduct) {
                    maxProduct = product;
                }
            }
            stack.push(i);
        }

        return (int) (maxProduct % MOD);
    }
}