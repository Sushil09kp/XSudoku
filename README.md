# Sudoku Validator

A React app that checks whether the numbers entered in a 9x9 Sudoku board break any Sudoku rule.

**Live demo:** https://x-sudoku-sand.vercel.app/

## Features

- 9x9 board that accepts only the digits 1-9
- Validate button that checks every row, column and 3x3 box
- Conflicting cells are highlighted
- Clear button that resets the board and the result
- Empty cells are ignored, so a partly filled board can be checked

## Tech stack

- React (functional components and the `useState` hook)
- Vite
- CSS
- Deployed on Vercel

## Run locally

```bash
git clone https://github.com/Sushil09kp/XSudoku.git
cd XSudoku
npm install
npm run dev
```

Open the local URL shown in the terminal.

## How validation works

The board is stored as a 2D array. The app builds 27 groups of cell positions (9 rows, 9 columns and 9 boxes). When Validate is clicked, each group is scanned for repeated digits. The positions of repeated digits are stored in a set and highlighted.

Editing any cell removes the old result and highlighting.

## Project structure

```
src/
  App.jsx     Board, validation logic and buttons
  App.css     Component styles
  index.css   Page styles
  main.jsx    React entry point
```