// Execution Context in JS

// Execution context means the environment where JavaScript code is executed.

// It contains:
// Variables
// Functions
// Scope
// this keyword

// Two types:

// 1. Global Execution Context
// 2. Function Execution Context


// Global Execution Context:

// The Global Execution Context is created when the JS program starts running.

// It contains:
// Global variables
// Global functions
// this (points to the global object)

// Example:

let a = 100;

function global() {
    console.log(a);
}

global();

// It stores:
// a = 100
// global = function



// Function Execution Context:

// When a function is called, JavaScript creates a new execution context for that function.

function greet() {
    let message = "hello js";
    console.log(message);
}

greet();



// Call Stack:

// The call stack is a stack data structure that manages execution contexts.

// It follows LIFO (Last In First Out)

function first() {
    second();
}

function second() {
    console.log("hello js");
}

first();



// Stack and Queue:

// Stack is a data structure that follows LIFO (Last In First Out).

// Stack follows the principle:
// LIFO (Last In First Out)

// The last element added will be the first element removed.

// Operations:

// Push → Add element
// Pop  → Remove element

// Real use in JavaScript:
// Used in
// Function calls
// Call stack
// Recursion

let stack = [];

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack);

stack.pop();

console.log(stack);



// Queue:

// Queue is a data structure that follows FIFO (First In First Out).

// Operations:

// Enqueue → Add element
// Dequeue → Remove element

// Real use in JavaScript:
// Used in
// Event loop
// Task queue
// Job scheduling

let queue = [];

queue.push(10);
queue.push(20);
queue.push(30);

console.log(queue);
queue.shift();

console.log(queue);

// Recursive Function:

function count(n) {
    if (n === 0) {
        console.log("done");
        return;
    }

    console.log(n);
    count(n - 1);
}

count(5);