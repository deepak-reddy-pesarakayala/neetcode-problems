class Solution {
    lexicographicallySmallestArray(nums: number[], limit: number): number[] {
        const sorted = [...nums].sort((a, b) => a - b);
        const groups: number[][] = [];
        const groupMap = new Map<number, number>();

        let group: number[] = [sorted[0]];
        let groupId = 0;

        for (let i = 1; i < sorted.length; i++) {
            if (sorted[i] - sorted[i - 1] <= limit) {
                group.push(sorted[i]);
            } else {
                groups.push(group);
                groupId++;
                group = [sorted[i]];
            }
        }

        groups.push(group);

        groupId = 0;
        for (const values of groups) {
            for (const value of values) {
                groupMap.set(value, groupId);
            }
            groupId++;
        }

        const queues = groups.map(values => [...values]);
        const positions = new Map<number, number>();

        for (let i = 0; i < queues.length; i++) {
            positions.set(i, 0);
        }

        return nums.map(value => {
            const id = groupMap.get(value)!;
            const index = positions.get(id)!;
            positions.set(id, index + 1);
            return queues[id][index];
        });
    }
}