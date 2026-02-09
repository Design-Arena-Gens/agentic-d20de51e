import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    // Simple AI-like responses based on patterns
    const responses = generateResponse(message);

    return NextResponse.json({ response: responses });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

function generateResponse(message: string): string {
  const msg = message.toLowerCase();

  // Code generation requests
  if (msg.includes("write") && (msg.includes("function") || msg.includes("code"))) {
    if (msg.includes("python")) {
      return `Here's a Python function example:

\`\`\`python
def example_function(param):
    """
    A sample function that demonstrates Python syntax.

    Args:
        param: The input parameter

    Returns:
        A processed result
    """
    result = param * 2
    return result

# Usage
output = example_function(5)
print(output)  # Output: 10
\`\`\``;
    }

    if (msg.includes("javascript") || msg.includes("js")) {
      return `Here's a JavaScript function example:

\`\`\`javascript
function exampleFunction(param) {
    // A sample function that demonstrates JavaScript syntax
    const result = param * 2;
    return result;
}

// Usage
const output = exampleFunction(5);
console.log(output);  // Output: 10
\`\`\``;
    }

    return `Here's a general code example:

\`\`\`
function processData(input) {
    // Process the input
    const result = input.transform();
    return result;
}
\`\`\`

Let me know if you need this in a specific language!`;
  }

  // Explanation requests
  if (msg.includes("explain") || msg.includes("what is")) {
    if (msg.includes("recursion")) {
      return `Recursion is a programming technique where a function calls itself to solve a problem.

Key concepts:
1. Base case: The condition that stops the recursion
2. Recursive case: The function calling itself with modified parameters

Example:
\`\`\`python
def factorial(n):
    if n <= 1:  # Base case
        return 1
    return n * factorial(n - 1)  # Recursive case
\`\`\`

The factorial of 5: 5! = 5 × 4 × 3 × 2 × 1 = 120`;
    }

    if (msg.includes("api")) {
      return `API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other.

Types of APIs:
- REST API: Uses HTTP requests (GET, POST, PUT, DELETE)
- GraphQL: Query language for APIs
- WebSocket: Real-time bidirectional communication
- SOAP: Protocol for exchanging structured information

Example REST API request:
\`\`\`javascript
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data));
\`\`\``;
    }

    return `I can explain various programming concepts! Try asking about:
- Recursion
- APIs
- Data structures
- Algorithms
- Design patterns
- Programming languages

What would you like to learn about?`;
  }

  // Question about capabilities
  if (msg.includes("what can you") || msg.includes("help me")) {
    return `I can assist you with:

🔧 Commands:
  - Execute built-in commands (calc, date, echo, etc.)
  - System information queries

💻 Programming:
  - Write code in multiple languages
  - Explain programming concepts
  - Debug code issues
  - Suggest best practices

📚 Learning:
  - Explain algorithms and data structures
  - Provide tutorials and examples
  - Answer technical questions

🎯 Problem Solving:
  - Break down complex problems
  - Suggest implementation approaches
  - Optimize code performance

Type 'help' for available commands or ask me anything!`;
  }

  // Greeting
  if (msg.match(/^(hi|hello|hey|greetings)/)) {
    return `Hello! I'm your Agentic CLI assistant. I'm here to help with:

- Answering programming questions
- Writing code snippets
- Explaining technical concepts
- Executing commands

What would you like to work on today?`;
  }

  // Math questions
  if (msg.match(/\d+[\+\-\*\/]\d+/)) {
    return `For calculations, use the calc command:

Example: calc ${msg.match(/\d+[\+\-\*\/]\d+/)?.[0]}

Or I can help explain mathematical concepts if you need!`;
  }

  // Default intelligent response
  return `I understand you're asking about: "${message}"

While I can provide basic assistance, here are some things I can help you with:

1. Built-in Commands:
   - Use 'calc' for calculations
   - Use 'help' to see all commands
   - Use 'joke' or 'quote' for something fun

2. Code & Programming:
   - Ask me to write code in any language
   - Request explanations of concepts
   - Get help with debugging

3. Information:
   - Ask about programming topics
   - Learn about technologies
   - Get best practices

Try rephrasing your question or ask me to write code, explain a concept, or use a built-in command!`;
}
