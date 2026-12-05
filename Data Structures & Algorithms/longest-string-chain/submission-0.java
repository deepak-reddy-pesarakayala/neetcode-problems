class Solution {
    public int longestStrChain(String[] words) {
        java.util.Arrays.sort(words, java.util.Comparator.comparingInt(String::length));

        java.util.Map<String, Integer> dp = new java.util.HashMap<>(words.length * 2);
        int maxChain = 1;

        for (String w : words) {
            int best = 1;
            int len = w.length();

            for (int i = 0; i < len; i++) {
                StringBuilder sb = new StringBuilder(len - 1);
                sb.append(w, 0, i).append(w, i + 1, len);
                String pred = sb.toString();

                Integer prevLen = dp.get(pred);
                if (prevLen != null && prevLen + 1 > best) {
                    best = prevLen + 1;
                }
            }

            dp.put(w, best);
            if (best > maxChain) {
                maxChain = best;
            }
        }

        return maxChain;
    }
}