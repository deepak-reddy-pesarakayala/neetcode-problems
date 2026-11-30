class Solution {
    numBusesToDestination(routes: number[][], source: number, target: number): number {
        if (source === target) return 0;

        const stopToBuses = new Map<number, number[]>();

        for (let i = 0; i < routes.length; i++) {
            for (const stop of routes[i]) {
                if (!stopToBuses.has(stop)) {
                    stopToBuses.set(stop, []);
                }
                stopToBuses.get(stop)!.push(i);
            }
        }

        if (!stopToBuses.has(source) || !stopToBuses.has(target)) {
            return -1;
        }

        const queue = [...stopToBuses.get(source)!];
        const visitedBuses = new Set<number>(queue);
        const visitedStops = new Set<number>([source]);

        let head = 0;
        let buses = 1;

        while (head < queue.length) {
            const size = queue.length - head;

            for (let i = 0; i < size; i++) {
                const bus = queue[head++];

                for (const stop of routes[bus]) {
                    if (stop === target) return buses;

                    if (visitedStops.has(stop)) continue;
                    visitedStops.add(stop);

                    for (const nextBus of stopToBuses.get(stop)!) {
                        if (!visitedBuses.has(nextBus)) {
                            visitedBuses.add(nextBus);
                            queue.push(nextBus);
                        }
                    }
                }
            }

            buses++;
        }

        return -1;
    }
}