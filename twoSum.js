const twoSum = (nums, target) => {
    let map = {}
    for (i=0;i<nums.length;i++) {
        let complement = target - nums[i]
        if (map[complement] !== undefined) {
            console.log([map[complement], i])
        }
        map[nums[i]] = i
    }
}

module.exports = twoSum;