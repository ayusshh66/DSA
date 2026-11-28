/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function(nums1, nums2) {

    let stack = []
    let ans = []

    for(let i=0; i< nums2.length ; i++){
        let top = stack[stack.length -1 ]
        if(nums1.includes(nums2[i])){
            stack.push(nums2[i])
        }else if (stack.length >0 && top < nums2[i]){
            ans.push(nums2[i])
            stack.pop()
        }else{
            ans.push(-1)
        }
    }
    return ans
    
};