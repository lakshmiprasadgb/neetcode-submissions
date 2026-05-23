class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const numsSet = new Set(nums);
        if(numsSet.keys().toArray().length < nums.length){
            return true;
        }
        else{
            return false;
        }
    }
}
