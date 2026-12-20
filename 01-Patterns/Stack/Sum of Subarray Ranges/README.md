# 2104. Sum of Subarray Ranges

## Pattern
Brute Force / Incremental Min-Max Tracking

## Algorithm
1. Initialize answer to 0.
2. Iterate through the array using left as the starting index.
3. Initialize minVal and maxVal with nums[left].
4. Iterate through the array again using right as the ending index.
5. For each new element:
   - Update maxVal if the current element is larger.
   - Update minVal if the current element is smaller.
6. Add maxVal - minVal to answer.
7. Return answer.

## Time Complexity
O(n²) - Every possible subarray is considered once, with constant-time updates.

## Space Complexity
O(1) - Only a few variables are used.

## Pattern Note
The range of a subarray is the difference between its maximum and minimum elements.

Instead of recalculating the minimum and maximum for every subarray, we maintain them incrementally as the right boundary expands.

For example:

Input: [1, 2, 3]

Subarrays and their ranges:
- [1] -> 0
- [1, 2] -> 1
- [1, 2, 3] -> 2
- [2] -> 0
- [2, 3] -> 1
- [3] -> 0

Output: 4