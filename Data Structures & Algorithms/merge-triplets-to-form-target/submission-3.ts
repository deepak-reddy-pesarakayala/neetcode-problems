class Solution {
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        let a = false;
        let b = false;
        let c = false;

        for (const triplet of triplets) {
            if (
                triplet[0] <= target[0] &&
                triplet[1] <= target[1] &&
                triplet[2] <= target[2]
            ) {
                if (triplet[0] === target[0]) a = true;
                if (triplet[1] === target[1]) b = true;
                if (triplet[2] === target[2]) c = true;
            }
        }

        return a && b && c;
    }
}