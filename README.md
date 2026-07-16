# Water Tank Problem

A vanilla JavaScript frontend solution for the **Water Tank Problem**.  
The app accepts block heights as a comma-separated list, calculates how many units of water can be trapped, and visualizes the result using **SVG**.

## Assignment Brief

Given `n` block heights, compute the number of water units stored between the blocks.  
The expected frontend solution should:

- Use **HTML, CSS, and Vanilla JavaScript**
- Calculate trapped water for a given height array
- Display the answer clearly
- Prefer an **SVG-based visualization** or a table view

## Features

- Accepts custom input such as `0,4,0,0,0,6,0,6,4,0`
- Calculates trapped rain water using the prefix max and suffix max approach
- Shows total trapped water in units
- Renders a block-and-water diagram using SVG
- Includes a light/dark theme toggle
- Persists theme choice in `localStorage`

## Example

Input:

```text
0,4,0,0,0,6,0,6,4,0
```

Output:

```text
18 Units
```

## How It Works

The solution uses the standard trapping rain water technique:

1. Compute the maximum height to the left of each block.
2. Compute the maximum height to the right of each block.
3. Water trapped at each position is:

```text
min(leftMax[i], rightMax[i]) - height[i]
```

4. Sum the trapped water across all positions.

The SVG renderer then draws:

- yellow squares for blocks
- blue squares for trapped water

## Project Structure

```text
index.html   # App markup
style.css    # Layout, colors, and theme styles
script.js    # Water calculation and SVG rendering
```

## Running the Project

### Option 1: Open Directly

1. Clone or download the repository.
2. Open `index.html` in a browser.

### Option 2: Use a Local Server

If you prefer to run it through a local server:

```bash
npx serve
```

or use any static server of your choice.

## Usage

1. Enter block heights separated by commas.
2. Click **Calculate Water**.
3. View the total trapped water and the SVG visualization.

## Validation Rules

- Input must be a comma-separated list of numbers
- Invalid values are rejected with an alert
- The current default example is prefilled in the input box

## Notes

- The visualization automatically scales to the tallest block plus trapped water.
- The theme toggle switches between light and dark mode and remembers the last selection.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- SVG

## Assignment Alignment

This implementation satisfies the assignment by providing:

- a frontend-only solution
- a correct trapped-water algorithm
- a visual representation of the result
- a clean, shareable Git repository structure

