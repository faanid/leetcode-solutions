# 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element

## Pattern
Dynamic Programming / Prefix-Suffix Arrays

## Algorithm
1. Create two arrays, left and right, initialized with 1.
2. Build the left array:
   - Traverse from left to right.
   - If nums[i] >= nums[i - 1], extend the previous non-decreasing subarray.
3. Build the right array:
   - Traverse from right to left.
   - If nums[i] <= nums[i + 1], extend the next non-decreasing subarray.
4. Initialize the answer with the maximum value in left.
5. Try replacing each element:
   - Get the non-decreasing length on its left.
   - Get the non-decreasing length on its right.
   - Consider extending either side using the replaced element.
6. If the element has neighbors and nums[i - 1] <= nums[i + 1], connect both sides through the replaced element.
7. Return the maximum length.

## Time Complexity
O(n) - Three linear traversals of the array.

## Space Complexity
O(n) - Two auxiliary arrays store prefix and suffix lengths.

## Pattern Note
The left array stores the length of the longest non-decreasing subarray ending at each index.

The right array stores the length of the longest non-decreasing subarray starting at each index.

By combining these values around one replaceable element, we can find the longest possible subarray without checking every replacement.