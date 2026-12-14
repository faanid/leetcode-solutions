# 15. 3Sum

## Pattern
Sorting + Two Pointers

## Algorithm
1. Sort the input array in ascending order.
2. Iterate through the array using index i.
3. Skip the current element if it is a duplicate of the previous element.
4. If the current element is greater than 0, stop the loop because no valid triplet can have a sum of zero.
5. Initialize two pointers:
   - left = i + 1
   - right = nums.length - 1
6. While left is smaller than right:
   - Calculate the sum of the three elements.
   - If the sum is less than 0, move left to the right.
   - If the sum is greater than 0, move right to the left.
   - If the sum equals 0:
     - Add the triplet to the result.
     - Skip duplicate values at both pointers.
     - Move both pointers inward.
7. Return the result.

## Time Complexity
O(n²) - Sorting takes O(n log n), and the nested iteration with two pointers takes O(n²).

## Space Complexity
O(log n) auxiliary space on average for sorting, excluding the output array. Sorting space depends on the implementation.

## Pattern Note
Sorting makes the Two Pointers technique possible.

For each fixed element, the two pointers search for two other numbers whose sum equals its negative.

Example:

Input:
[-1, 0, 1, 2, -1, -4]

Sorted:
[-4, -1, -1, 0, 1, 2]

Output:
[[-1, -1, 2], [-1, 0, 1]]

Duplicate values must be skipped to avoid returning the same triplet more than once.