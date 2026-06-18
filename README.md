# Overview

My goal with this project was to step away from basic tutorials and actually build something useful from scratch. As a software engineer, I wanted to practice structuring real data, handling user input in real-time, and figuring out how to use TypeScript's compiler configurations to catch bugs before they even happen.

I built a simple, interactive Command Line Interface (CLI) Inventory Management System. It runs directly in your terminal and lets you do all the core database basics: viewing your stock, adding new products, updating existing items, and deleting them when they are gone. It uses a clean menu loop so you can keep managing your inventory without the program constantly closing.

I wrote this software because I wanted to get comfortable with TypeScript. I wanted to see how it differs from regular JavaScript, learn how to use TypeScript classes and arrays properly, and understand how to fix type errors (like making sure variables aren't accidentally `undefined`). 


# Development Environment

Here are the tools I used to build this project:
* **VS Code:** My code editor of choice for writing and testing the application.
* **Git & GitHub:** For saving my progress and managing my code repository.
* **Command Prompt / Terminal:** Where I ran and tested the interactive menu.

The project is built using **TypeScript**. I also used a couple of important tools to make it work on Node.js:
* **ts-node:** This lets me run my TypeScript files directly in the terminal without having to manually convert them to JavaScript files first.
* **Node.js 'readline' module:** A built-in Node tool that lets the terminal ask the user questions and wait for their typed answers.

# Useful Websites

- [TypeScript for Beginners Docs](https://www.typescriptlang.org/docs/handbook/intro.html)
- [How to use Node.js Readline](https://nodejs.org/api/readline.html)
- [Understanding tsconfig.json settings](https://www.typescriptlang.org/tsconfig)

# Future Work

- **Save Data to a File:** Right now, the inventory resets every time you close the app. I want to add a feature that saves the items to a local `.json` file so the data stays there.
- **Better Input Checks:** I need to add validation so users can't accidentally type text into the quantity field or create an item with a blank name.
- **Search Bar:** Add a search option to the menu so users can type a name and instantly find a specific item instead of scrolling through the whole list.
