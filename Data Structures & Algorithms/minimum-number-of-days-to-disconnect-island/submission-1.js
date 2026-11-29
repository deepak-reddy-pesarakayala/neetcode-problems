class Solution {
    minDays(grid) {
        const m = grid.length;
        const n = grid[0].length;
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

        const countIslands = () => {
            const visited = Array.from({ length: m }, () => Array(n).fill(false));
            let count = 0;

            for (let r = 0; r < m; r++) {
                for (let c = 0; c < n; c++) {
                    if (grid[r][c] === 1 && !visited[r][c]) {
                        count++;
                        const stack = [[r, c]];
                        visited[r][c] = true;

                        while (stack.length) {
                            const [x, y] = stack.pop();

                            for (const [dx, dy] of dirs) {
                                const nx = x + dx;
                                const ny = y + dy;

                                if (
                                    nx >= 0 && nx < m &&
                                    ny >= 0 && ny < n &&
                                    grid[nx][ny] === 1 &&
                                    !visited[nx][ny]
                                ) {
                                    visited[nx][ny] = true;
                                    stack.push([nx, ny]);
                                }
                            }
                        }
                    }
                }
            }

            return count;
        };

        if (countIslands() !== 1) return 0;

        for (let r = 0; r < m; r++) {
            for (let c = 0; c < n; c++) {
                if (grid[r][c] === 1) {
                    grid[r][c] = 0;

                    if (countIslands() !== 1) return 1;

                    grid[r][c] = 1;
                }
            }
        }

        return 2;
    }
}
