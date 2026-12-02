class Solution {
    public boolean validPartition(int[] nums) {
        int n = nums.length;
        if (n < 2) {
            return false;
        }

        boolean dp0 = false; 
        boolean dp1 = true;  
        boolean dp2 = false; 

        for (int k = 2; k <= n; k++) {
            boolean curr = false;

            if (dp1 && nums[k - 2] == nums[k - 1]) {
                curr = true;
            }

            if (!curr && k >= 3 && dp0) {
                int a = nums[k - 3];
                int b = nums[k - 2];
                int c = nums[k - 1];
                boolean allEqual = (a == b) && (b == c);
                boolean consecutive = (b == a + 1) && (c == b + 1);
                if (allEqual || consecutive) {
                    curr = true;
                }
            }

            dp0 = dp1;
            dp1 = dp2;
            dp2 = curr;
        }

        return dp2;
    }
}