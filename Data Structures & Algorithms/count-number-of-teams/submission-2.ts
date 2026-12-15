class Solution {
    numTeams(rating: number[]): number {
        const n = rating.length;
        let count = 0;

        for (let j = 1; j < n - 1; j++) {
            let leftSmaller = 0;
            let leftGreater = 0;
            let rightSmaller = 0;
            let rightGreater = 0;

            for (let i = 0; i < j; i++) {
                if (rating[i] < rating[j]) {
                    leftSmaller++;
                } else {
                    leftGreater++;
                }
            }

            for (let k = j + 1; k < n; k++) {
                if (rating[k] < rating[j]) {
                    rightSmaller++;
                } else {
                    rightGreater++;
                }
            }

            count += leftSmaller * rightGreater;
            count += leftGreater * rightSmaller;
        }

        return count;
    }
}
