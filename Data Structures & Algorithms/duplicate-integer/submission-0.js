class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hasDuplicates = false;
        const lengthArr = nums.length;
        for(let i = 0; i < lengthArr; i++){
            const elem = nums.shift();
            for(let j = 0 ; j < nums.length; j++){
                if(elem === nums[j]){
                    hasDuplicates = true;
                    break;
                }
            }
            if(nums.length < 2 || hasDuplicates){
                break;
            }
        }
        return hasDuplicates;
    }
}
