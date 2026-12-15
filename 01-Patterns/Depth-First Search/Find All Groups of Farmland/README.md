# 1992. Find All Groups of Farmland

## Pattern
2D Array Traversal / Matrix Boundary Detection

## Algorithm
1. Get the number of rows and columns in the matrix.
2. Initialize an empty result array.
3. Traverse every cell in the matrix.
4. Check whether the current cell is the top-left corner of a farmland group:
   - The current cell must contain 1.
   - The cell above must be 0 or the current cell must be in the first row.
   - The cell to the left must be 0 or the current cell must be in the first column.
5. If the top-left corner is found:
   - Move right to find the rightmost column.
   - Move down to find the bottommost row.
6. Store the coordinates in the result as:
   [topRow, leftColumn, bottomRow, rightColumn]
7. Return the result array.

## Time Complexity
O(m * n) - Every matrix cell is visited once, and boundary detection takes linear time overall under the problem constraints.

## Space Complexity
O(k) - The result array stores k farmland groups, excluding the output array's required space, auxiliary space is O(1).

## Pattern Note
A farmland group forms a rectangular area.

The top-left corner can be identified by checking that:
- The current cell is farmland (1).
- There is no farmland directly above it.
- There is no farmland directly to its left.

Once the top-left corner is found, the bottom-right corner can be determined by moving right and down.