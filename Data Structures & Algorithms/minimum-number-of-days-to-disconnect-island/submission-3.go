func minDays(grid [][]int) int {
    m, n := len(grid), len(grid[0])
    dirs := [][2]int{{0, 1}, {0, -1}, {1, 0}, {-1, 0}}

    disc := make([][]int, m)
    low := make([][]int, m)

    for i := 0; i < m; i++ {
        disc[i] = make([]int, n)
        low[i] = make([]int, n)
    }

    timer := 0
    islands := 0
    articulation := false

    var dfs func(int, int, int, int)

    dfs = func(r, c, pr, pc int) {
        timer++
        disc[r][c] = timer
        low[r][c] = timer
        children := 0

        for _, d := range dirs {
            nr, nc := r+d[0], c+d[1]

            if nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] == 0 {
                continue
            }

            if disc[nr][nc] == 0 {
                children++
                dfs(nr, nc, r, c)

                if low[nr][nc] < low[r][c] {
                    low[r][c] = low[nr][nc]
                }

                if pr != -1 && low[nr][nc] >= disc[r][c] {
                    articulation = true
                }
            } else if nr != pr || nc != pc {
                if disc[nr][nc] < low[r][c] {
                    low[r][c] = disc[nr][nc]
                }
            }
        }

        if pr == -1 && children > 1 {
            articulation = true
        }
    }

    land := 0
    startR, startC := -1, -1

    for r := 0; r < m; r++ {
        for c := 0; c < n; c++ {
            if grid[r][c] == 1 {
                land++
                if startR == -1 {
                    startR, startC = r, c
                }
            }
        }
    }

    if land == 0 {
        return 0
    }

    dfs(startR, startC, -1, -1)

    for r := 0; r < m; r++ {
        for c := 0; c < n; c++ {
            if grid[r][c] == 1 && disc[r][c] == 0 {
                islands++
            }
        }
    }

    if islands > 0 {
        return 0
    }

    visited := 0
    for r := 0; r < m; r++ {
        for c := 0; c < n; c++ {
            if disc[r][c] > 0 {
                visited++
            }
        }
    }

    if visited != land {
        return 0
    }

    if land == 1 || articulation {
        return 1
    }

    return 2
}