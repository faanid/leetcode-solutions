# 13. Roman to Integer

## Pattern
Hash Map / Single Pass

## Algorithm
1. Create a Hash Map that stores the value of each Roman numeral.
2. Initialize the result to 0.
3. Traverse the string from left to right.
4. For each character:
   - Get its numeric value.
   - Get the value of the next character, or 0 if there is no next character.
5. Compare the current value with the next value:
   - If the current value is smaller, subtract it from the result.
   - Otherwise, add it to the result.
6. Return the final result.

## Time Complexity
O(n) - Each character is visited once. Hash Map lookups take O(1) on average.

## Space Complexity
O(1) - The Hash Map contains a fixed number of Roman numeral symbols.

## Pattern Note
In Roman numerals, a smaller value before a larger value means subtraction.

Examples:
- IV = 5 - 1 = 4
- IX = 10 - 1 = 9
- VI = 5 + 1 = 6
- XII = 10 + 1 + 1 = 12

The algorithm only needs to compare each symbol with the next one to determine whether to add or subtract its value.