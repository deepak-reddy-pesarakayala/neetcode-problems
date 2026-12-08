var Solution = function() {};

Solution.prototype.numberOfWays = function(corridor) {
    const MOD = 1000000007;
    let seats = 0;
    let plants = 0;
    let result = 1;

    for (const ch of corridor) {
        if (ch === 'S') {
            seats++;

            if (seats > 2 && seats % 2 === 1) {
                result = (result * (plants + 1)) % MOD;
                plants = 0;
            }
        } else if (seats >= 2 && seats % 2 === 0) {
            plants++;
        }
    }

    return seats >= 2 && seats % 2 === 0 ? result : 0;
};