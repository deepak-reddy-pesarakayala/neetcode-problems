var Solution = function() {};

Solution.prototype.longestObstacleCourseAtEachPosition = function(obstacles) {
    const tails = [];
    const result = [];

    for (const num of obstacles) {
        let left = 0;
        let right = tails.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (tails[mid] > num) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        result.push(left + 1);
        tails[left] = num;
    }

    return result;
};
