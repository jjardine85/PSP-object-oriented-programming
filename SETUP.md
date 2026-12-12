# Introduction
The classes in this repo (Account.js, Transaction.js & Customer.js) are written in JavaScript. The documentation below is designed to be used by a developer wishing to run these classes locally but anyone who has the below tools should be able to run the commands.

# Setup 

These classes are written in JavaScript and NodeJs is required to run these in your terminal. Tools suggested are noted below:

Windows:
Powershell/Windows Terminal/Git Bash
NodeJs

Linux/MacOS:
Terminal
NodeJs

Altering these files can be done with a text editor of your choice, such as Windows notepad. Enhanced capability is available from dedicated editors such as Atom, notepad++ or Visual Studio Code. GitHub also offers an option to use Visual Studio Code in the browser: https://github.com/github/dev

## Running tests

Tests can be run from the command line in Windows/Mac/Linux.

First: Clone the repository
Second: Install the dependencies with npm install
Third: Tests can be run on any platform with npm test

## Additional changes and manually testing output
There is an instantiation of an example customer in the Customer.js file. This file can be run by entering the below in the terminal and pressing enter:

node Customer.js

Small alterations can be made to this Customer.js to indicate functionality, for example:

console.log(customer1.getAddrss) will return the address of customer1