func numBusesToDestination(routes [][]int, source int, target int) int {
    if source == target {
        return 0
    }

    stopToBuses := make(map[int][]int)

    for i, route := range routes {
        for _, stop := range route {
            stopToBuses[stop] = append(stopToBuses[stop], i)
        }
    }

    visitedBuses := make([]bool, len(routes))
    visitedStops := make(map[int]bool)

    queue := []int{source}
    visitedStops[source] = true
    buses := 0

    for len(queue) > 0 {
        size := len(queue)
        buses++

        for i := 0; i < size; i++ {
            stop := queue[0]
            queue = queue[1:]

            for _, bus := range stopToBuses[stop] {
                if visitedBuses[bus] {
                    continue
                }

                visitedBuses[bus] = true

                for _, nextStop := range routes[bus] {
                    if nextStop == target {
                        return buses
                    }

                    if !visitedStops[nextStop] {
                        visitedStops[nextStop] = true
                        queue = append(queue, nextStop)
                    }
                }
            }
        }
    }

    return -1
}