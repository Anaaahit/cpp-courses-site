export const ACHIEVEMENTS = [
    { id: 'first-steps', name: 'First Steps', desc: 'Complete your very first task', icon: 'star' },
    { id: 'quiz-first', name: 'Checkpoint Passed', desc: 'Pass your first checkpoint quiz', icon: 'check' },
    { id: 'streak-3', name: 'On Fire', desc: 'Complete 3 tasks in a row without failing', icon: 'fire' },
    { id: 'streak-5', name: 'Unstoppable', desc: 'Complete 5 tasks in a row without failing', icon: 'fire' },
    { id: 'streak-10', name: 'Flawless', desc: 'Complete 10 tasks in a row without failing', icon: 'fire' },
    { id: 'speed-1', name: 'Speed Runner', desc: 'Complete a lesson in under 10 minutes', icon: 'bolt' },
    { id: 'lesson-complete', name: 'Lesson Complete', desc: 'Finish every task in a lesson', icon: 'check' },
    { id: 'all-lessons', name: 'Graduate', desc: 'Complete all lessons in the course', icon: 'trophy' },
];

export const LESSONS = [

// ============================================================
// LESSON 1
// ============================================================
{
    id: 1,
    title: 'Getting Started, Variables, and I/O',
    sections: [
        {
            id: 'roadmap',
            title: 'Course Roadmap',
            html: '<p>Here\'s where we\'re headed:</p><ol><li><strong>Lesson 1 (this one):</strong> Setup, first program, variables, types, I/O</li><li>Lesson 2: Operators, expressions, type conversion</li><li>Lesson 3: Conditionals (if/else, switch)</li><li>Lesson 4: Loops (for, while, do-while)</li><li>Lesson 5: Functions</li><li>Lesson 6: Arrays and strings</li><li>Lesson 7: Pointers and references</li><li>Lesson 8: Structs and intro to classes</li><li>Lesson 9: Vectors and STL intro</li><li>Lesson 10: File I/O and capstone project</li></ol><p>Each lesson: <strong>theory &rarr; example &rarr; tasks</strong>. Do the tasks.</p>'
        },
        {
            id: 'what-is-cpp',
            title: '1.1 What is C++?',
            html: '<p>C++ is a <strong>compiled</strong> language. A compiler translates your <code>.cpp</code> file into machine code before it runs.</p><pre data-lang="flow"><code>your_code.cpp  --[compiler]-->  executable  --[run]-->  output</code></pre><h3>Setting up</h3><ol><li><strong>Online:</strong> <a href="https://www.onlinegdb.com/online_c++_compiler" target="_blank" rel="noopener">onlinegdb.com</a> — no install needed</li><li><strong>Local:</strong> Install MinGW (Windows), Xcode CLI (Mac: <code>xcode-select --install</code>), or <code>sudo apt install g++</code> (Linux)</li></ol><p>Compile: <code>g++ myfile.cpp -o myprogram</code> then <code>./myprogram</code></p>'
        },
        {
            id: 'first-program',
            title: '1.2 Your first program',
            html: '<pre data-lang="cpp"><code>#include &lt;iostream&gt;\n\nint main() {\n    std::cout &lt;&lt; "Hello, world!" &lt;&lt; std::endl;\n    return 0;\n}</code></pre><ul><li><code>#include &lt;iostream&gt;</code> — includes the I/O library</li><li><code>int main()</code> — entry point, returns an int</li><li><code>std::cout &lt;&lt; ... &lt;&lt; std::endl;</code> — prints to console</li><li><code>return 0;</code> — signals success to the OS</li><li><code>;</code> — every statement ends with a semicolon</li></ul>'
        },
        {
            id: 'variables',
            title: '1.3 Variables and Types',
            html: '<p>C++ is <strong>statically typed</strong> — you declare the type and it never changes.</p><table><thead><tr><th>Type</th><th>Stores</th><th>Example</th></tr></thead><tbody><tr><td><code>int</code></td><td>Whole numbers</td><td><code>42</code>, <code>-7</code></td></tr><tr><td><code>double</code></td><td>Decimals</td><td><code>3.14</code></td></tr><tr><td><code>char</code></td><td>Single character</td><td><code>\'A\'</code></td></tr><tr><td><code>bool</code></td><td>True/false</td><td><code>true</code></td></tr><tr><td><code>std::string</code></td><td>Text</td><td><code>"hello"</code></td></tr></tbody></table><pre data-lang="cpp"><code>int age = 20;\ndouble price = 19.99;\nchar grade = \'A\';\nbool isStudent = true;\nstd::string name = "Alex";\nconst double PI = 3.14159; // cannot be reassigned</code></pre>'
        },
        {
            id: 'io',
            title: '1.4 Input and Output',
            html: '<pre data-lang="cpp"><code>#include &lt;iostream&gt;\n#include &lt;string&gt;\n\nint main() {\n    std::string name;\n    std::cout &lt;&lt; "Name? ";\n    std::cin &gt;&gt; name;           // reads one word\n    // std::getline(std::cin, name); // reads full line\n    std::cout &lt;&lt; "Hello, " &lt;&lt; name &lt;&lt; std::endl;\n    return 0;\n}</code></pre><ul><li><code>std::cin &gt;&gt; x;</code> — reads input (stops at whitespace for strings)</li><li><code>std::getline(std::cin, s);</code> — reads an entire line</li><li>You can chain <code>&lt;&lt;</code>: <code>std::cout &lt;&lt; "a" &lt;&lt; "b" &lt;&lt; "c";</code></li></ul>'
        },
        {
            id: 'comments',
            title: '1.5 Comments',
            html: '<pre data-lang="cpp"><code>// single-line comment\n\n/* multi-line\n   comment */\n\nint x = 5; // end-of-line comment</code></pre><p>Comments are ignored by the compiler. Explain <em>why</em>, not <em>what</em>.</p>'
        },
        {
            id: 'vscode',
            title: '1.6 Setting Up VS Code for C++',
            html: '<h3>Essential setup</h3><ol><li>Install <a href="https://code.visualstudio.com" target="_blank" rel="noopener">VS Code</a></li><li>Install a C++ compiler (see 1.1)</li><li>Install the <strong>C/C++ extension</strong> by Microsoft (<code>Ctrl+Shift+X</code>, search "C/C++") — gives you:<ul><li><strong>IntelliSense</strong> — autocompletion as you type (<code>Tab</code> to accept)</li><li><strong>Error squiggles</strong> — red lines under errors before you compile</li><li><strong>Problems panel</strong> — <code>Ctrl+Shift+M</code> to see all errors</li><li><strong>Go to Definition</strong> — <code>F12</code> on any function/variable</li></ul></li></ol><h3>Integrated terminal</h3><p><code>Ctrl+\`</code> opens the terminal. Compile and run without leaving the editor:</p><pre data-lang="terminal"><code>g++ main.cpp -o main && ./main</code></pre><h3>Useful shortcuts</h3><ul><li><strong>Format code:</strong> <code>Shift+Alt+F</code></li><li><strong>Toggle line comment:</strong> <code>Ctrl+/</code></li><li><strong>Multi-cursor:</strong> <code>Alt+Click</code> or <code>Ctrl+D</code> selects next occurrence</li><li><strong>Fold code:</strong> <code>Ctrl+Shift+[</code> / <code>]</code></li></ul><h3>Recommended extensions</h3><ul><li><strong>Better C++ Syntax</strong> by Jeff Hykin — improved highlighting</li><li><strong>CodeLLDB</strong> — debugger for macOS/Linux</li></ul>'
        }
    ],
    tasks: [
        {
            id: '1-1', title: 'Hello, You', type: 'write',
            starterCode: '// Print your name and a greeting\n// Example: My name is Sam. I\'m learning C++!\n\n',
            description: 'Write a program that prints your name and a greeting using <code>std::cout</code>.',
            exampleOutput: 'My name is Sam. I\'m learning C++!',
            checks: [
                { pattern: '#include\\s*<iostream>', message: 'Include <iostream>.' },
                { pattern: 'int\\s+main\\s*\\(', message: 'Need a main() function.' },
                { pattern: 'std::cout\\s*<<', message: 'Use std::cout << to print.' },
                { pattern: '"[^"]{3,}"', message: 'Print a string with at least a few characters.' },
                { pattern: 'return\\s+0\\s*;', message: 'End with return 0;' }
            ],
            hints: ['Start with #include <iostream>', 'Write int main() { ... }', 'Inside: std::cout << "your text" << std::endl;', 'Every statement needs a semicolon.']
        },
        {
            id: '1-2', title: 'Personal Info Card', type: 'write',
            starterCode: '// Declare: int age, double height, char letter, bool likesPizza\n// Print them in a sentence\n\n',
            description: 'Declare variables of different types and print them. Printing a bool shows 1 or 0 — that\'s expected.',
            exampleOutput: 'I am 20 years old, 1.75m tall, my favorite letter is Q, and it is 1 that I like pizza.',
            checks: [
                { pattern: '#include\\s*<iostream>', message: 'Include <iostream>.' },
                { pattern: 'int\\s+main\\s*\\(', message: 'Need main().' },
                { pattern: '\\bint\\s+\\w+\\s*=', message: 'Declare an int.' },
                { pattern: '\\bdouble\\s+\\w+\\s*=', message: 'Declare a double.' },
                { pattern: "\\bchar\\s+\\w+\\s*='.", message: 'Declare a char with single quotes.' },
                { pattern: '\\bbool\\s+\\w+\\s*=', message: 'Declare a bool.' },
                { pattern: 'std::cout\\s*<<', message: 'Use cout to print.' },
                { pattern: 'return\\s+0\\s*;', message: 'End with return 0;' }
            ],
            hints: ['int age = 20;', 'double height = 1.75;', "char letter = 'Q';", 'bool likesPizza = true;', 'Chain them: cout << "I am " << age << " years old." << endl;']
        },
        {
            id: '1-3', title: 'Simple Calculator', type: 'write',
            starterCode: '// Read two integers, print sum, difference, product, quotient\n\n',
            description: 'Read two integers with <code>std::cin</code>, print their sum, difference, product, and quotient.',
            exampleOutput: 'Sum: 13\nDifference: 7\nProduct: 30\nQuotient: 3',
            checks: [
                { pattern: 'std::cin\\s*>>', message: 'Use std::cin >> to read input.' },
                { pattern: 'std::cin\\s*>>\\s*\\w+.*std::cin\\s*>>\\s*\\w+', message: 'Read two variables.' },
                { pattern: '\\+|\\-', message: 'Use + and - operators.' },
                { pattern: '\\*', message: 'Use * for multiplication.' },
                { pattern: '/', message: 'Use / for division.' },
                { pattern: 'std::cout\\s*<<.*Sum', message: 'Print "Sum" label.' },
                { pattern: 'std::cout\\s*<<.*Difference', message: 'Print "Difference" label.' },
                { pattern: 'std::cout\\s*<<.*Product', message: 'Print "Product" label.' },
                { pattern: 'std::cout\\s*<<.*Quotient', message: 'Print "Quotient" label.' }
            ],
            hints: ['int a, b; cin >> a >> b;', 'cout << "Sum: " << a + b << endl;', 'cout << "Product: " << a * b << endl;']
        },
        {
            id: '1-4', title: 'Mad Libs', type: 'edit',
            starterCode: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    std::string animal;\n    int number;\n\n    // TODO: Use std::getline to read the name\n\n\n    // TODO: Read the animal with std::cin\n\n\n    // TODO: Read the number with std::cin\n\n\n    // TODO: Print a silly sentence using all three variables\n\n\n    return 0;\n}',
            description: 'Complete the program. Use <code>std::getline</code> for the name (so spaces work). Combine into a silly sentence.',
            exampleOutput: 'Jamie Lee encountered 42 angry penguins at the store.',
            checks: [
                { pattern: 'std::getline\\s*\\(\\s*std::cin\\s*,', message: 'Use std::getline(std::cin, name).' },
                { pattern: 'std::cin\\s*>>\\s*\\w+', message: 'Use cin >> for animal.' },
                { pattern: 'std::cin\\s*>>\\s*\\w+', message: 'Use cin >> for number.' },
                { pattern: 'std::cout\\s*<<.*name', message: 'Print the name.' },
                { pattern: 'std::cout\\s*<<.*animal', message: 'Print the animal.' },
                { pattern: 'std::cout\\s*<<.*number', message: 'Print the number.' }
            ],
            hints: ['Call getline FIRST, before any cin >>.', 'getline(std::cin, name);', 'cin >> animal >> number;', 'cout << name << " encountered " << number << " " << animal << endl;']
        },
        {
            id: '1-5', title: 'Const Challenge', type: 'edit',
            starterCode: '#include <iostream>\n\nint main() {\n    // TODO: Declare a const int for days in a week\n\n\n    // TODO: Print it\n\n\n    // TODO: Uncomment this line to see the compile error\n    // daysInWeek = 8;\n\n    return 0;\n}',
            description: 'Declare <code>const int daysInWeek = 7;</code>, print it, then uncomment the reassignment line. The error IS the expected result.',
            exampleOutput: '(compile error is expected)',
            checks: [
                { pattern: '\\bconst\\s+int\\s+\\w+\\s*=\\s*7\\s*;', message: 'Declare: const int daysInWeek = 7;' },
                { pattern: 'std::cout\\s*<<.*daysInWeek', message: 'Print the variable.' },
                { pattern: 'daysInWeek\\s*=\\s*8', message: 'Uncomment the reassignment line.' }
            ],
            hints: ['const int daysInWeek = 7;', 'cout << daysInWeek << endl;', 'Remove the // from daysInWeek = 8;']
        }
    ],
    quiz: [
        {
            q: 'What does the C++ compiler do?',
            options: [
                'Automatically manages memory and garbage collection',
                'Translates your .cpp source code into machine code before the program runs',
                'Runs your program line by line at runtime'
            ],
            answer: 1
        },
        {
            q: 'Which line correctly declares a constant integer?',
            options: [
                'const int daysInWeek = 7;',
                'let daysInWeek = 7;',
                'const daysInWeek = 7;'
            ],
            answer: 0
        },
        {
            q: 'When reading input, what is the difference between std::cin >> name and std::getline(std::cin, name)?',
            options: [
                'cin >> reads one word (stops at whitespace), while getline reads the whole line',
                'They are completely identical',
                'getline only works with numbers, cin only with strings'
            ],
            answer: 0
        },
        {
            q: 'What does std::endl do in a std::cout statement?',
            options: [
                'Clears the console screen',
                'Ends the current line and flushes the output buffer',
                'Declares the end of the main() function'
            ],
            answer: 1
        }
    ]
},

// ============================================================
// LESSON 2
// ============================================================
{
    id: 2,
    title: 'Operators, Expressions, and Type Conversion',
    sections: [
        {
            id: 'arithmetic',
            title: '2.1 Arithmetic Operators',
            html: '<p>C++ provides the standard math operators:</p><table><thead><tr><th>Operator</th><th>Meaning</th><th>Example</th><th>Result</th></tr></thead><tbody><tr><td><code>+</code></td><td>Addition</td><td><code>5 + 3</code></td><td><code>8</code></td></tr><tr><td><code>-</code></td><td>Subtraction</td><td><code>5 - 3</code></td><td><code>2</code></td></tr><tr><td><code>*</code></td><td>Multiplication</td><td><code>5 * 3</code></td><td><code>15</code></td></tr><tr><td><code>/</code></td><td>Division</td><td><code>7 / 2</code></td><td><code>3</code> (integer!)</td></tr><tr><td><code>%</code></td><td>Modulo (remainder)</td><td><code>7 % 2</code></td><td><code>1</code></td></tr></tbody></table><h3>Integer division</h3><p>When <strong>both</strong> operands are integers, <code>/</code> discards the decimal part. <code>7 / 2</code> gives <code>3</code>, not <code>3.5</code>. To get the decimal, at least one operand must be a double: <code>7.0 / 2</code> gives <code>3.5</code>.</p><h3>Modulo</h3><p><code>%</code> gives the remainder after division. It only works with integers. Useful for checking even/odd (<code>x % 2 == 0</code>), extracting digits, and wrapping values.</p><pre data-lang="cpp"><code>int minutes = 137;\nint hours = minutes / 60;   // 2\nint mins = minutes % 60;    // 17</code></pre>'
        },
        {
            id: 'increment',
            title: '2.2 Increment and Decrement',
            html: '<pre data-lang="cpp"><code>int x = 5;\nx++;    // x is now 6 (post-increment)\n++x;    // x is now 7 (pre-increment)\nx--;    // x is now 6\n--x;    // x is now 5</code></pre><p>The difference between <code>x++</code> and <code>++x</code> matters when used <em>inside an expression</em>:</p><pre data-lang="cpp"><code>int a = 5;\nint b = a++;   // b gets 5, THEN a becomes 6\nint c = ++a;   // a becomes 7, THEN c gets 7</code></pre><p>When used alone (on its own line), they\'re identical. But inside expressions, <code>++x</code> increments first, <code>x++</code> uses the value first then increments.</p><p><strong>VS Code tip:</strong> IntelliSense will show you the type of every expression. Hover over <code>a++</code> and you\'ll see it resolves to <code>int</code> — the value <em>before</em> increment.</p>'
        },
        {
            id: 'comparison-logical',
            title: '2.3 Comparison and Logical Operators',
            html: '<p>Comparison operators return a <code>bool</code> (<code>true</code> or <code>false</code>):</p><table><thead><tr><th>Operator</th><th>Meaning</th></tr></thead><tbody><tr><td><code>==</code></td><td>Equal to</td></tr><tr><td><code>!=</code></td><td>Not equal to</td></tr><tr><td><code>&lt;</code> <code>&gt;</code></td><td>Less than / Greater than</td></tr><tr><td><code>&lt;=</code> <code>&gt;=</code></td><td>Less/greater or equal</td></tr></tbody></table><p><strong>Common mistake:</strong> <code> = </code> is assignment, <code> == </code> is comparison. Writing <code>if (x = 5)</code> <em>assigns</em> 5 to x (and the if is always true). You almost always want <code>==</code>.</p><h3>Logical operators</h3><table><thead><tr><th>Operator</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td><code>&&</code></td><td>AND</td><td><code>age > 0 && age < 120</code></td></tr><tr><td><code>||</code></td><td>OR</td><td><code>day == "Sat" || day == "Sun"</code></td></tr><tr><td><code>!</code></td><td>NOT</td><td><code>!isRaining</code></td></tr></tbody></table><p><strong>Short-circuit evaluation:</strong> <code>&&</code> stops if the left side is false. <code>||</code> stops if the left side is true. This matters if the right side has side effects (like a function call).</p>'
        },
        {
            id: 'type-conversion',
            title: '2.4 Type Conversion',
            html: '<h3>Implicit conversion</h3><p>C++ automatically converts types in mixed expressions:</p><pre data-lang="cpp"><code>int x = 3;\ndouble y = x + 1.5;  // x is promoted to double, y = 4.5\ndouble z = 7 / 2;      // z = 3.0 (both are int, division happens first!)\ndouble w = 7.0 / 2;    // w = 3.5</code></pre><p>The rule: operations between <code>int</code> and <code>double</code> promote the <code>int</code> to <code>double</code> <em>before</em> the operation. But <code>7 / 2</code> is int/int, so the decimal is lost <em>before</em> the result is assigned to a double.</p><h3>Explicit conversion (C++ style)</h3><pre data-lang="cpp"><code>int a = 7, b = 2;\ndouble result = static_cast&lt;double&gt;(a) / b;  // 3.5</code></pre><p><code>static_cast&lt;type&gt;(value)</code> is the modern C++ way to convert types. It\'s safer than C-style casts like <code>(double)a</code> because it\'s explicit and searchable.</p><h3>std::boolalpha</h3><pre data-lang="cpp"><code>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\n\nint main() {\n    bool x = true;\n    std::cout &lt;&lt; x &lt;&lt; std::endl;             // prints "1"\n    std::cout &lt;&lt; std::boolalpha &lt;&lt; x &lt;&lt; std::endl;  // prints "true"\n    return 0;\n}</code></pre><p><code>std::boolalpha</code> makes bools print as "true"/"false" instead of 1/0. It\'s "sticky" — once set, it applies to all subsequent bool outputs until you use <code>std::noboolalpha</code>.</p>'
        },
        {
            id: 'precedence',
            title: '2.5 Operator Precedence',
            html: '<p>Like math, C++ has rules for which operators execute first:</p><ol><li><code>*</code> <code>/</code> <code>%</code> (left to right)</li><li><code>+</code> <code>-</code> (left to right)</li><li><code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code></li><li><code>==</code> <code>!=</code></li><li><code>&&</code></li><li><code>||</code></li><li><code>=</code> (assignment, right to left)</li></ol><p>When in doubt, <strong>use parentheses</strong>. They make your intent clear and prevent bugs:</p><pre data-lang="cpp"><code>// Confusing:\nbool ok = a > 0 && b > 0 || c == 0;\n\n// Clear:\nbool ok = (a > 0 && b > 0) || (c == 0);</code></pre><p><strong>VS Code tip:</strong> If you hover over a complex expression, VS Code\'s IntelliSense doesn\'t evaluate it, but the error squiggles will catch mismatched parentheses immediately.</p>'
        }
    ],
    tasks: [
        {
            id: '2-1', title: 'Minutes Converter', type: 'write',
            starterCode: '// Read a number of minutes (int)\n// Convert to hours and remaining minutes using / and %\n// Example: 137 minutes = 2 hours and 17 minutes\n\n',
            description: 'Read a number of minutes, convert to hours and remaining minutes using <code>/</code> and <code>%</code>.',
            exampleOutput: 'Enter minutes: 137\n2 hours and 17 minutes',
            checks: [
                { pattern: 'std::cin\\s*>>', message: 'Read input with cin.' },
                { pattern: '/\\s*60', message: 'Use / 60 to get hours.' },
                { pattern: '%\\s*60', message: 'Use % 60 to get remaining minutes.' },
                { pattern: 'std::cout\\s*<<.*hours', message: 'Print the hours.' },
                { pattern: 'std::cout\\s*<<.*minutes', message: 'Print the remaining minutes.' }
            ],
            hints: ['int total; cin >> total;', 'int hours = total / 60;', 'int mins = total % 60;', 'cout << hours << " hours and " << mins << " minutes" << endl;']
        },
        {
            id: '2-2', title: 'Boolalpha Output', type: 'edit',
            starterCode: '#include <iostream>\n#include <iomanip>\n\nint main() {\n    int age;\n    bool isStudent;\n    bool hasID;\n\n    std::cout << "Enter age: ";\n    std::cin >> age;\n    isStudent = (age <= 25);\n    hasID = (age >= 16);\n\n    // TODO: Print isStudent and hasID using std::boolalpha\n    // so they show "true" or "false" instead of 1 or 0\n\n\n    return 0;\n}',
            description: 'Use <code>std::boolalpha</code> to print the bool values as "true"/"false".',
            exampleOutput: 'Enter age: 20\nisStudent: true\nhasID: true',
            checks: [
                { pattern: 'std::boolalpha', message: 'Use std::boolalpha before printing bools.' },
                { pattern: 'std::cout\\s*<<.*isStudent', message: 'Print isStudent.' },
                { pattern: 'std::cout\\s*<<.*hasID', message: 'Print hasID.' }
            ],
            hints: ['#include <iomanip> is already there.', 'cout << boolalpha << "isStudent: " << isStudent << endl;', 'boolalpha only needs to be set once.']
        },
        {
            id: '2-3', title: 'Type Conversion Fix', type: 'edit',
            starterCode: '#include <iostream>\n\nint main() {\n    int a = 7;\n    int b = 2;\n\n    // This gives 3.0, not 3.5 — fix it using static_cast\n    double wrong = a / b;\n    std::cout << "Wrong: " << wrong << std::endl;\n\n    // TODO: Use static_cast<double> to get the correct result (3.5)\n    double correct = /* fix this expression */;\n    std::cout << "Correct: " << correct << std::endl;\n\n    return 0;\n}',
            description: 'Fix the division using <code>static_cast&lt;double&gt;</code> so it produces 3.5 instead of 3.0.',
            exampleOutput: 'Wrong: 3\nCorrect: 3.5',
            checks: [
                { pattern: 'static_cast\\s*<\\s*double\\s*>', message: 'Use static_cast<double>(...) to convert.' },
                { pattern: 'static_cast\\s*<\\s*double\\s*>\\s*\\(\\s*a\\s*\\)', message: 'Cast a (or b) to double before dividing.' },
                { pattern: '/\\s*b', message: 'Divide by b after the cast.' }
            ],
            hints: ['static_cast<double>(a) / b', 'You only need to cast ONE operand.', 'The cast forces double division instead of int division.']
        }
    ],
    quiz: [
        {
            q: 'What is the result of 7 / 2 when both values are integers?',
            options: [
                '3 — integer division discards the decimal part',
                '3.5',
                '3.0'
            ],
            answer: 0
        },
        {
            q: 'After running int x = 5; int y = x++; what are the values of x and y?',
            options: [
                'x = 6, y = 6',
                'x = 6, y = 5 — y gets the value before the increment',
                'x = 5, y = 5'
            ],
            answer: 1
        },
        {
            q: 'Which line correctly converts a to double before dividing a / b?',
            options: [
                'double result = a / b;',
                'double result = static_cast(a) / b;',
                'double result = static_cast<double>(a) / b;'
            ],
            answer: 2
        },
        {
            q: 'What does 7 % 2 evaluate to?',
            options: [
                '1 — the remainder after dividing 7 by 2',
                '3 — the quotient',
                '3.5'
            ],
            answer: 0
        }
    ]
},

// ============================================================
// LESSON 3
// ============================================================
{
    id: 3,
    title: 'Conditionals (if/else, switch)',
    sections: [
        {
            id: 'if-else',
            title: '3.1 if, else if, else',
            html: '<p>Conditionals let your program make decisions:</p><pre data-lang="cpp"><code>int age;\nstd::cin >> age;\n\nif (age >= 18) {\n    std::cout &lt;&lt; "Adult" &lt;&lt; std::endl;\n} else if (age >= 13) {\n    std::cout &lt;&lt; "Teenager" &lt;&lt; std::endl;\n} else {\n    std::cout &lt;&lt; "Child" &lt;&lt; std::endl;\n}</code></pre><ul><li>The condition in parentheses must be a <code>bool</code> expression</li><li>Curly braces <code>{}</code> are optional for single statements, but <strong>always use them</strong> — it prevents bugs when you add lines later</li><li><code>else if</code> chains are checked top to bottom — first match wins</li></ul><p><strong>VS Code tip:</strong> Type <code>if</code> and press <code>Tab</code> — the C/C++ extension auto-completes the skeleton with braces and cursor placement.</p>'
        },
        {
            id: 'nested',
            title: '3.2 Nested Conditionals',
            html: '<p>You can put conditionals inside conditionals:</p><pre data-lang="cpp"><code>int age;\nbool hasTicket;\nstd::cin >> age >> hasTicket;\n\nif (age >= 18) {\n    if (hasTicket) {\n        std::cout &lt;&lt; "Welcome!" &lt;&lt; std::endl;\n    } else {\n        std::cout &lt;&lt; "You need a ticket." &lt;&lt; std::endl;\n    }\n} else {\n    std::cout &lt;&lt; "Too young." &lt;&lt; std::endl;\n}</code></pre><p>Don\'t nest too deep — if you have 3+ levels, consider restructuring with <code>&&</code>/<code>||</code> or a different approach.</p>'
        },
        {
            id: 'switch',
            title: '3.3 switch Statement',
            html: '<p><code>switch</code> is cleaner than long <code>if/else if</code> chains when comparing against specific values:</p><pre data-lang="cpp"><code>int day;\nstd::cin >> day;\n\nswitch (day) {\n    case 1: std::cout &lt;&lt; "Monday"; break;\n    case 2: std::cout &lt;&lt; "Tuesday"; break;\n    case 3: std::cout &lt;&lt; "Wednesday"; break;\n    // ...\n    default: std::cout &lt;&lt; "Invalid day"; break;\n}</code></pre><ul><li><code>break</code> exits the switch. Without it, execution <strong>falls through</strong> to the next case (this is intentional in C++ but usually a bug)</li><li><code>default</code> handles values that don\'t match any case</li><li>switch works with: integers, chars, enums — <strong>not</strong> strings or doubles</li></ul>'
        },
        {
            id: 'ternary',
            title: '3.4 Ternary Operator',
            html: '<p>For simple if/else that picks a value:</p><pre data-lang="cpp"><code>// Instead of:\nstd::string label;\nif (age >= 18) { label = "adult"; }\nelse { label = "minor"; }\n\n// You can write:\nstd::string label = (age >= 18) ? "adult" : "minor";</code></pre><p>Syntax: <code>condition ? value_if_true : value_if_false</code></p><p>Use it for simple assignments. Don\'t nest ternaries — they become unreadable fast.</p>'
        }
    ],
    tasks: [
        {
            id: '3-1', title: 'Grade Calculator', type: 'write',
            starterCode: '// Read a score (0-100), print the letter grade:\n// 90+ = A, 80-89 = B, 70-79 = C, 60-69 = D, below 60 = F\n\n',
            description: 'Read a score and print the letter grade using if/else if.',
            exampleOutput: 'Enter score: 85\nGrade: B',
            checks: [
                { pattern: 'std::cin\\s*>>', message: 'Read the score.' },
                { pattern: 'if\\s*\\(', message: 'Use if/else if chains.' },
                { pattern: '>=\\s*90|>\\s*89', message: 'Check for A (90+).' },
                { pattern: '>=\\s*80|>\\s*79', message: 'Check for B (80-89).' },
                { pattern: '>=\\s*70|>\\s*69', message: 'Check for C (70-79).' },
                { pattern: '>=\\s*60|>\\s*59', message: 'Check for D (60-69).' },
                { pattern: 'else', message: 'Handle F as the else case.' },
                { pattern: 'std::cout\\s*<<.*Grade', message: 'Print "Grade: ..." ' }
            ],
            hints: ['int score; cin >> score;', 'if (score >= 90) { cout << "Grade: A" << endl; }', 'else if (score >= 80) { ... }', 'The else at the end handles below 60.']
        },
        {
            id: '3-2', title: 'Leap Year Checker', type: 'write',
            starterCode: '// Read a year, check if it\'s a leap year:\n// Divisible by 4, BUT not by 100, UNLESS also by 400\n// Examples: 2000 = yes, 1900 = no, 2024 = yes, 2023 = no\n\n',
            description: 'Check if a year is a leap year using the divisibility rules.',
            exampleOutput: 'Enter year: 2024\n2024 is a leap year.',
            checks: [
                { pattern: 'std::cin\\s*>>', message: 'Read the year.' },
                { pattern: '%\\s*4\\s*==\\s*0', message: 'Check divisibility by 4.' },
                { pattern: '%\\s*100\\s*!=\\s*0|%\\s*400\\s*==\\s*0', message: 'Handle the 100/400 exception.' },
                { pattern: '&&|\\|\\|', message: 'Combine conditions with && or ||.' },
                { pattern: 'std::cout\\s*<<.*leap', message: 'Print whether it\'s a leap year.' }
            ],
            hints: ['A year is leap if: (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)', 'Use && for AND, || for OR.', 'bool leap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);']
        },
        {
            id: '3-3', title: 'Day of Week Switch', type: 'write',
            starterCode: '// Read a number 1-7, print the day name using switch\n// 1=Monday ... 7=Sunday\n\n',
            description: 'Use a <code>switch</code> statement to convert a number to a day name.',
            exampleOutput: 'Enter day (1-7): 3\nWednesday',
            checks: [
                { pattern: 'switch\\s*\\(', message: 'Use a switch statement.' },
                { pattern: 'case\\s+1', message: 'Have case 1.' },
                { pattern: 'case\\s+7', message: 'Have case 7.' },
                { pattern: 'break;', message: 'Use break after each case.' },
                { pattern: 'default', message: 'Have a default case.' },
                { pattern: 'std::cout\\s*<<.*(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)', message: 'Print day names.' }
            ],
            hints: ['switch (day) {', 'case 1: cout << "Monday"; break;', 'Don\'t forget break; after each case!', 'default: cout << "Invalid"; break;']
        }
    ],
    quiz: [
        {
            q: 'What does break; do inside a switch statement?',
            options: [
                'Ends the entire program',
                'Restarts the switch from the top',
                'Exits the switch so execution does not fall through to the next case'
            ],
            answer: 2
        },
        {
            q: 'Which types can a switch statement work with?',
            options: [
                'Strings and doubles',
                'Integers, chars, and enums — but not strings or doubles',
                'Any type at all'
            ],
            answer: 1
        },
        {
            q: 'What is std::string label = (age >= 18) ? "adult" : "minor"; an example of?',
            options: [
                'A switch statement',
                'A ternary operator — a shorthand for an if/else that picks a value',
                'A logical operator'
            ],
            answer: 1
        },
        {
            q: 'How does an if / else if chain decide which branch runs?',
            options: [
                'Conditions are checked top to bottom and the first match wins',
                'The last matching condition always wins',
                'It runs every matching branch'
            ],
            answer: 0
        }
    ]
},

// ============================================================
// LESSON 4
// ============================================================
{
    id: 4,
    title: 'Loops (for, while, do-while)',
    sections: [
        {
            id: 'while-loop',
            title: '4.1 while Loop',
            html: '<p>Repeats code <strong>while</strong> a condition is true:</p><pre data-lang="cpp"><code>int count = 0;\nwhile (count < 5) {\n    std::cout &lt;&lt; count &lt;&lt; std::endl;\n    count++;    // don\'t forget to update the condition!\n}</code></pre><p>Use <code>while</code> when you don\'t know how many iterations you need in advance (e.g., reading until end of file).</p><p><strong>Infinite loop warning:</strong> If the condition never becomes false, the loop runs forever. <code>Ctrl+C</code> in the terminal to stop it.</p>'
        },
        {
            id: 'for-loop',
            title: '4.2 for Loop',
            html: '<p>Use <code>for</code> when you know how many iterations you need:</p><pre data-lang="cpp"><code>for (int i = 0; i < 5; i++) {\n    std::cout &lt;&lt; i &lt;&lt; std::endl;\n}\n// Prints: 0 1 2 3 4</code></pre><p>Three parts inside the parentheses, separated by semicolons:</p><ol><li><strong>Initialization</strong> — runs once before the loop</li><li><strong>Condition</strong> — checked before each iteration</li><li><strong>Update</strong> — runs after each iteration</li></ol><p>You can also count down: <code>for (int i = 10; i > 0; i--)</code></p><p><strong>VS Code tip:</strong> Type <code>for</code> and press <code>Tab</code> — the extension fills in the skeleton.</p>'
        },
        {
            id: 'do-while',
            title: '4.3 do-while Loop',
            html: '<p>Like <code>while</code>, but the body <strong>always runs at least once</strong>:</p><pre data-lang="cpp"><code>int number;\ndo {\n    std::cout &lt;&lt; "Enter a positive number: ";\n    std::cin &gt;&gt; number;\n} while (number &lt;= 0);</code></pre><p>Use <code>do-while</code> when you need to do something before checking the condition (like validating input). Note the semicolon after <code>while (condition);</code> — it\'s required.</p>'
        },
        {
            id: 'break-continue',
            title: '4.4 break and continue',
            html: '<p><code>break</code> — exits the loop entirely:</p><pre data-lang="cpp"><code>for (int i = 0; i < 100; i++) {\n    if (i == 5) break;   // loop stops at i=5\n    std::cout &lt;&lt; i &lt;&lt; " ";\n}\n// Prints: 0 1 2 3 4</code></pre><p><code>continue</code> — skips the rest of the current iteration:</p><pre data-lang="cpp"><code>for (int i = 0; i < 6; i++) {\n    if (i == 3) continue;  // skip i=3\n    std::cout &lt;&lt; i &lt;&lt; " ";\n}\n// Prints: 0 1 2 4 5</code></pre><p>Use them sparingly — overusing <code>break</code>/<code>continue</code> makes code harder to follow.</p>'
        },
        {
            id: 'nested-loops',
            title: '4.5 Nested Loops',
            html: '<p>A loop inside a loop. The inner loop completes all iterations for each single iteration of the outer loop:</p><pre data-lang="cpp"><code>for (int i = 1; i &lt;= 3; i++) {\n    for (int j = 1; j &lt;= 3; j++) {\n        std::cout &lt;&lt; i &lt;&lt; "," &lt;&lt; j &lt;&lt; " ";\n    }\n    std::cout &lt;&lt; std::endl;\n}\n// 1,1 1,2 1,3\n// 2,1 2,2 2,3\n// 3,1 3,2 3,3</code></pre><p>Useful for: multiplication tables, 2D patterns, processing grids/matrices.</p>'
        }
    ],
    tasks: [
        {
            id: '4-1', title: 'Sum to N', type: 'write',
            starterCode: '// Read a positive integer N\n// Print the sum of all numbers from 1 to N\n// Example: N=5, sum = 1+2+3+4+5 = 15\n\n',
            description: 'Read N, print the sum of 1 to N using a loop.',
            exampleOutput: 'Enter N: 5\nSum: 15',
            checks: [
                { pattern: 'std::cin\\s*>>', message: 'Read N.' },
                { pattern: 'for\\s*\\(|while\\s*\\(', message: 'Use a loop.' },
                { pattern: '\\+\\s*=|\\+\\s*\\w', message: 'Accumulate the sum with +.' },
                { pattern: 'std::cout\\s*<<.*[Ss]um', message: 'Print the sum.' }
            ],
            hints: ['int n; cin >> n;', 'int sum = 0;', 'for (int i = 1; i <= n; i++) { sum += i; }', 'cout << "Sum: " << sum << endl;']
        },
        {
            id: '4-2', title: 'Multiplication Table', type: 'write',
            starterCode: '// Read a number N, print its multiplication table (1 to 10)\n// Example: N=3\n// 3 x 1 = 3\n// 3 x 2 = 6\n// ...\n// 3 x 10 = 30\n\n',
            description: 'Print a multiplication table for a given number.',
            exampleOutput: 'Enter number: 3\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30',
            checks: [
                { pattern: 'for\\s*\\(', message: 'Use a for loop.' },
                { pattern: '\\*\\s*\\w|\\w\\s*\\*', message: 'Multiply in the loop body.' },
                { pattern: 'std::cout\\s*<<.*x', message: 'Print in "N x i = result" format.' }
            ],
            hints: ['for (int i = 1; i <= 10; i++)', 'cout << n << " x " << i << " = " << n * i << endl;']
        },
        {
            id: '4-3', title: 'FizzBuzz', type: 'write',
            starterCode: '// Print 1 to 20, but:\n// - If divisible by 3, print "Fizz"\n// - If divisible by 5, print "Buzz"\n// - If divisible by both, print "FizzBuzz"\n// - Otherwise print the number\n\n',
            description: 'Classic FizzBuzz. Use a for loop with if/else if conditions.',
            exampleOutput: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz',
            checks: [
                { pattern: 'for\\s*\\(', message: 'Use a for loop (1 to 20).' },
                { pattern: '%\\s*3\\s*==\\s*0', message: 'Check divisibility by 3.' },
                { pattern: '%\\s*5\\s*==\\s*0', message: 'Check divisibility by 5.' },
                { pattern: 'FizzBuzz', message: 'Handle the "both" case (check it FIRST).' },
                { pattern: 'std::cout\\s*<<', message: 'Print inside the loop.' }
            ],
            hints: ['Check "both 3 AND 5" FIRST, before the individual checks.', 'if (i % 15 == 0) cout << "FizzBuzz";', 'else if (i % 3 == 0) cout << "Fizz";', 'else if (i % 5 == 0) cout << "Buzz";', 'else cout << i;']
        }
    ],
    quiz: [
        {
            q: 'How many times does a do-while loop body always execute?',
            options: [
                'At least once — the condition is checked after the body',
                'Zero times if the condition starts out false',
                'Exactly 10 times'
            ],
            answer: 0
        },
        {
            q: 'What does continue; do inside a loop?',
            options: [
                'Exits the loop entirely',
                'Restarts the whole program',
                'Skips the rest of the current iteration and continues with the next one'
            ],
            answer: 2
        },
        {
            q: 'In for (int i = 0; i < 5; i++), when does the update i++ run?',
            options: [
                'Before the loop starts',
                'After each iteration, before the condition is checked again',
                'Only when the condition becomes false'
            ],
            answer: 1
        },
        {
            q: 'Which loop is the best fit when you don\'t know how many iterations you need in advance?',
            options: [
                'A for loop',
                'A do-while loop',
                'A while loop'
            ],
            answer: 2
        }
    ]
},

// ============================================================
// LESSON 5
// ============================================================
{
    id: 5,
    title: 'Functions',
    sections: [
        {
            id: 'why-functions',
            title: '5.1 Why Functions?',
            html: '<p>Functions let you reuse code, organize logic, and make programs readable. Instead of copying the same 10 lines everywhere, you write a function once and call it from anywhere.</p><p><strong>VS Code tip:</strong> <code>Ctrl+Shift+F</code> searches across all files. If you find yourself repeating code, extract it into a function. <code>F12</code> jumps to a function\'s definition from anywhere it\'s called.</p>'
        },
        {
            id: 'declaring',
            title: '5.2 Declaring and Calling Functions',
            html: '<pre data-lang="cpp"><code>#include &lt;iostream&gt;\n\n// Function declaration (prototype)\nint add(int a, int b);\n\nint main() {\n    int result = add(3, 5);   // function call\n    std::cout &lt;&lt; result &lt;&lt; std::endl;  // 8\n    return 0;\n}\n\n// Function definition\nint add(int a, int b) {\n    return a + b;\n}</code></pre><ul><li><strong>Parameters</strong> (<code>int a, int b</code>) — variables the function receives</li><li><strong>Arguments</strong> (<code>3, 5</code>) — actual values passed in</li><li><strong>Return type</strong> (<code>int</code>) — type of value the function gives back</li><li>The declaration can go above main, definition below — or you can put the definition above main and skip the declaration</li></ul>'
        },
        {
            id: 'void-functions',
            title: '5.3 Void Functions and Scope',
            html: '<p><code>void</code> means the function doesn\'t return a value:</p><pre data-lang="cpp"><code>void greet(std::string name) {\n    std::cout &lt;&lt; "Hello, " &lt;&lt; name &lt;&lt; "!" &lt;&lt; std::endl;\n    // no return statement needed\n}</code></pre><h3>Variable scope</h3><p>Variables declared inside a function are <strong>local</strong> — they only exist inside that function and are destroyed when it returns:</p><pre data-lang="cpp"><code>void example() {\n    int x = 10;   // local to example()\n}\n\nint main() {\n    // std::cout << x;  // ERROR: x doesn\'t exist here\n}</code></pre><p>Parameters are also local variables. Global variables (declared outside all functions) exist everywhere but should be avoided — they make code hard to reason about.</p>'
        },
        {
            id: 'overloading-defaults',
            title: '5.4 Overloading and Default Parameters',
            html: '<h3>Function overloading</h3><p>You can have multiple functions with the <strong>same name</strong> but different parameter types:</p><pre data-lang="cpp"><code>int add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\n// C++ picks the right one based on argument types</code></pre><h3>Default parameters</h3><pre data-lang="cpp"><code>void greet(std::string name, std::string greeting = "Hello") {\n    std::cout &lt;&lt; greeting &lt;&lt; ", " &lt;&lt; name &lt;&lt; std::endl;\n}\n\ngreet("Alice");              // "Hello, Alice"\ngreet("Bob", "Hey");        // "Hey, Bob"</code></pre><p>Default parameters go at the <strong>end</strong> of the parameter list. You can\'t have a non-default parameter after a default one.</p>'
        }
    ],
    tasks: [
        {
            id: '5-1', title: 'Area Calculator', type: 'write',
            starterCode: '// Write two functions:\n// double circleArea(double radius) — returns pi * r * r\n// double rectArea(double width, double height) — returns w * h\n// In main, call both and print results\n\n',
            description: 'Write two functions to calculate areas. Use <code>3.14159</code> for pi.',
            exampleOutput: 'Circle area (r=5): 78.5397\nRectangle area (3x4): 12',
            checks: [
                { pattern: 'double\\s+circleArea\\s*\\(', message: 'Declare circleArea function.' },
                { pattern: 'double\\s+rectArea\\s*\\(', message: 'Declare rectArea function.' },
                { pattern: 'return.*\\*', message: 'Use multiplication in the return.' },
                { pattern: 'circleArea\\s*\\(', message: 'Call circleArea in main.' },
                { pattern: 'rectArea\\s*\\(', message: 'Call rectArea in main.' },
                { pattern: 'std::cout\\s*<<.*(area|Area)', message: 'Print the results.' }
            ],
            hints: ['double circleArea(double r) { return 3.14159 * r * r; }', 'double rectArea(double w, double h) { return w * h; }', 'cout << "Circle area: " << circleArea(5) << endl;']
        },
        {
            id: '5-2', title: 'Is Even Function', type: 'write',
            starterCode: '// Write a function: bool isEven(int n)\n// Returns true if n is even, false otherwise\n// In main, read a number and print whether it\'s even or odd\n\n',
            description: 'Write <code>bool isEven(int n)</code> that returns true if n is even.',
            exampleOutput: 'Enter number: 7\n7 is odd',
            checks: [
                { pattern: 'bool\\s+isEven\\s*\\(\\s*int', message: 'Declare bool isEven(int n).' },
                { pattern: 'return.*%', message: 'Use modulo to check evenness.' },
                { pattern: 'isEven\\s*\\(', message: 'Call isEven in main.' },
                { pattern: 'if\\s*\\(', message: 'Use the result in a conditional.' },
                { pattern: 'std::cout\\s*<<.*(even|odd|Even|Odd)', message: 'Print even or odd.' }
            ],
            hints: ['bool isEven(int n) { return n % 2 == 0; }', 'if (isEven(x)) { cout << x << " is even"; }', 'else { cout << x << " is odd"; }']
        },
        {
            id: '5-3', title: 'Power Function', type: 'write',
            starterCode: '// Write: int power(int base, int exp)\n// Returns base raised to exp (exp >= 0)\n// Do NOT use pow() — use a loop\n// Example: power(2, 3) = 8\n\n',
            description: 'Implement integer exponentiation with a loop. No <code>pow()</code> allowed.',
            exampleOutput: '2^3 = 8\n5^0 = 1\n3^4 = 81',
            checks: [
                { pattern: 'int\\s+power\\s*\\(\\s*int\\s*\\w+\\s*,\\s*int', message: 'Declare int power(int base, int exp).' },
                { pattern: 'for\\s*\\(|while\\s*\\(', message: 'Use a loop (not pow()).' },
                { pattern: '\\*\\s*=|\\*\\s*result|result\\s*\\*', message: 'Multiply in each iteration.' },
                { pattern: 'return\\s+', message: 'Return the result.' },
                { pattern: 'power\\s*\\(', message: 'Call power in main.' }
            ],
            hints: ['int power(int base, int exp) {', 'int result = 1;', 'for (int i = 0; i < exp; i++) { result *= base; }', 'return result;', 'Note: any number to the 0th power is 1, and the loop handles this (runs 0 times).']
        }
    ],
    quiz: [
        {
            q: 'In the call int result = add(3, 5); what are 3 and 5 called?',
            options: [
                'Returns',
                'Parameters',
                'Arguments — the actual values passed into the function'
            ],
            answer: 2
        },
        {
            q: 'Where can a variable declared inside a function be used?',
            options: [
                'Only inside that function — it is local and destroyed when the function returns',
                'Anywhere in the program',
                'Only inside main()'
            ],
            answer: 0
        },
        {
            q: 'What does a void return type mean?',
            options: [
                'It always returns 0',
                'It doesn\'t return a value — used for functions that just do something',
                'It returns a null pointer'
            ],
            answer: 1
        },
        {
            q: 'Which is a valid rule about default parameters?',
            options: [
                'They go at the end of the parameter list',
                'They must be the first parameter',
                'A function can only have one parameter'
            ],
            answer: 0
        }
    ]
},

// ============================================================
// LESSON 6
// ============================================================
{
    id: 6,
    title: 'Arrays and Strings',
    sections: [
        {
            id: 'arrays',
            title: '6.1 Arrays',
            html: '<p>An array stores multiple values of the same type in contiguous memory:</p><pre data-lang="cpp"><code>int scores[5];                  // uninitialized array of 5 ints\nint scores[5] = {90, 85, 70, 95, 80};  // initialized\nint scores[] = {90, 85, 70};    // size deduced (3)</code></pre><ul><li>Indexing starts at <strong>0</strong>: <code>scores[0]</code> is the first element</li><li><code>scores[5]</code> is <strong>out of bounds</strong> — there is no 5th index (only 0-4). This causes undefined behavior, often a silent bug.</li><li>Array size must be known at compile time (for basic arrays)</li></ul><pre data-lang="cpp"><code>int scores[5] = {90, 85, 70, 95, 80};\nstd::cout &lt;&lt; scores[0];    // 90\nstd::cout &lt;&lt; scores[4];    // 80\nscores[2] = 75;             // change the 3rd element</code></pre>'
        },
        {
            id: 'looping-arrays',
            title: '6.2 Looping Through Arrays',
            html: '<pre data-lang="cpp"><code>int arr[5] = {10, 20, 30, 40, 50};\n\n// Traditional for loop (need the size)\nfor (int i = 0; i &lt; 5; i++) {\n    std::cout &lt;&lt; arr[i] &lt;&lt; " ";\n}\n\n// Range-based for loop (C++11) — cleaner\nfor (int x : arr) {\n    std::cout &lt;&lt; x &lt;&lt; " ";\n}</code></pre><p>Range-based for: <code>for (type variable : array)</code>. It iterates over every element. Use <code>for (const int& x : arr)</code> to avoid copying large elements.</p><p><strong>VS Code tip:</strong> Type <code>for</code> and press <code>Tab</code> — you can cycle through for-loop snippets with <code>Tab</code> again.</p>'
        },
        {
            id: 'strings',
            title: '6.3 std::string',
            html: '<pre data-lang="cpp"><code>#include &lt;string&gt;\n\nstd::string name = "Hello";\nstd::cout &lt;&lt; name.length();     // 5\nstd::cout &lt;&lt; name[0];           // \'H\'\nstd::cout &lt;&lt; name.substr(1,3);  // "ell" (start, length)\n\nname += " World";   // append\nname.find("World"); // returns index 6\nname.find("xyz");   // returns std::string::npos (not found)</code></pre><h3>Useful string functions</h3><table><thead><tr><th>Function</th><th>What it does</th></tr></thead><tbody><tr><td><code>.length()</code> or <code>.size()</code></td><td>Number of characters</td></tr><tr><td><code>.empty()</code></td><td>Returns true if string is empty</td></tr><tr><td><code>.substr(pos, len)</code></td><td>Extract substring</td></tr><tr><td><code>.find(str)</code></td><td>Find first occurrence (returns index or npos)</td></tr><tr><td><code>.append(str)</code> or <code>+=</code></td><td>Append text</td></tr><tr><td><code>.at(i)</code></td><td>Like <code>[i]</code> but with bounds checking</td></tr></tbody></table>'
        },
        {
            id: 'char-functions',
            title: '6.4 Character Functions',
            html: '<pre data-lang="cpp"><code>#include &lt;cctype&gt;\n\nchar c = \'a\';\nstd::toupper(c);    // returns \'A\' (doesn\'t modify c!)\nc = std::toupper(c);  // now c is \'A\'\nstd::isalpha(c);    // true\nstd::isdigit(c);    // false\nstd::isspace(\' \');  // true</code></pre><p>Key functions from <code>&lt;cctype&gt;</code>: <code>isalpha</code>, <code>isdigit</code>, <code>isalnum</code>, <code>isspace</code>, <code>isupper</code>, <code>islower</code>, <code>toupper</code>, <code>tolower</code>. They take an <code>int</code> (a char) and return an <code>int</code>.</p>'
        }
    ],
    tasks: [
        {
            id: '6-1', title: 'Array Min/Max', type: 'write',
            starterCode: '// Read 5 integers into an array\n// Print the minimum and maximum values\n\n',
            description: 'Find and print the min and max of 5 numbers stored in an array.',
            exampleOutput: 'Enter 5 numbers: 3 9 1 7 4\nMin: 1\nMax: 9',
            checks: [
                { pattern: 'int\\s+\\w+\\s*\\[\\s*5\\s*\\]', message: 'Declare an int array of size 5.' },
                { pattern: 'std::cin\\s*>>', message: 'Read input (use a loop or chain 5 reads).' },
                { pattern: 'for\\s*\\(', message: 'Use a loop to process the array.' },
                { pattern: '<\\s*\\w+|>\\s*\\w+', message: 'Compare to find min/max.' },
                { pattern: 'std::cout\\s*<<.*(Min|min|[Mm]inimum)', message: 'Print the minimum.' },
                { pattern: 'std::cout\\s*<<.*(Max|max|[Mm]aximum)', message: 'Print the maximum.' }
            ],
            hints: ['int arr[5]; for(int i=0;i<5;i++) cin >> arr[i];', 'int minVal = arr[0], maxVal = arr[0];', 'Loop from i=1 to 4, compare each element.', 'if (arr[i] < minVal) minVal = arr[i];']
        },
        {
            id: '6-2', title: 'String Palindrome', type: 'write',
            starterCode: '// Read a string, check if it\'s a palindrome (reads same forwards and backwards)\n// Ignore case: "Racecar" should be a palindrome\n// Hint: compare characters from both ends moving inward\n\n',
            description: 'Check if a string is a palindrome. Case-insensitive.',
            exampleOutput: 'Enter word: Racecar\n"Racecar" is a palindrome.',
            checks: [
                { pattern: '#include\\s*<string>', message: 'Include <string>.' },
                { pattern: 'std::getline\\s*\\(|std::cin\\s*>>', message: 'Read the string.' },
                { pattern: 'for\\s*\\(|while\\s*\\(', message: 'Use a loop to compare characters.' },
                { pattern: 'std::tolower|std::toupper', message: 'Handle case (convert to lower/upper before comparing).' },
                { pattern: 'std::cout\\s*<<.*palindrome', message: 'Print whether it\'s a palindrome.' }
            ],
            hints: ['Convert the string to all lowercase first, or use tolower() on each char.', 'Compare s[0] with s[length-1], s[1] with s[length-2], etc.', 'for (int i = 0; i < s.length()/2; i++)', 'if (tolower(s[i]) != tolower(s[s.length()-1-i])) { not palindrome }']
        },
        {
            id: '6-3', title: 'Count Words', type: 'write',
            starterCode: '// Read a full line of text using getline\n// Count and print how many words it contains\n// Words are separated by spaces\n// Hint: count the transitions from space to non-space\n\n',
            description: 'Count words in a sentence. Words are separated by spaces.',
            exampleOutput: 'Enter a sentence: the quick brown fox\nWord count: 4',
            checks: [
                { pattern: 'std::getline\\s*\\(', message: 'Use getline to read the full line.' },
                { pattern: 'for\\s*\\(', message: 'Loop through the string.' },
                { pattern: '\\s|isspace', message: 'Check for space characters.' },
                { pattern: 'std::cout\\s*<<.*(count|Count|words|Words)', message: 'Print the word count.' }
            ],
            hints: ['bool inWord = false; int count = 0;', 'for each char:', 'if it\'s a space, inWord = false;', 'if it\'s not a space AND !inWord, then count++ and inWord = true;']
        }
    ],
    quiz: [
        {
            q: 'What is the first index of an array in C++?',
            options: [
                '0',
                '1',
                'The size of the array'
            ],
            answer: 0
        },
        {
            q: 'Given int scores[5] = {90, 85, 70, 95, 80}; what does accessing scores[5] do?',
            options: [
                'Accesses the sixth element',
                'It is out of bounds (valid indices are 0-4) and causes undefined behavior',
                'It returns 0'
            ],
            answer: 1
        },
        {
            q: 'What does "Hello".find("xyz") return when the text is not present?',
            options: [
                '0',
                'The length of the string',
                'std::string::npos — a special value meaning "not found"'
            ],
            answer: 2
        },
        {
            q: 'What does std::toupper(\'a\') do?',
            options: [
                'Modifies the variable in place',
                'Returns \'A\' but does not modify the original character',
                'Throws an error unless <cctype> is included'
            ],
            answer: 1
        }
    ]
},

// ============================================================
// LESSON 7
// ============================================================
{
    id: 7,
    title: 'Pointers and References',
    sections: [
        {
            id: 'what-are-pointers',
            title: '7.1 What Are Pointers?',
            html: '<p>Every variable lives at a specific memory address. A <strong>pointer</strong> is a variable that stores a memory address.</p><pre data-lang="cpp"><code>int x = 42;\nint* ptr = &x;    // ptr holds the address of x\n\nstd::cout &lt;&lt; x;       // 42 (the value)\nstd::cout &lt;&lt; &x;      // 0x7ffe... (the address)\nstd::cout &lt;&lt; ptr;     // 0x7ffe... (same address)\nstd::cout &lt;&lt; *ptr;    // 42 (dereference: get the value at that address)\n\n*ptr = 100;            // change x through the pointer\nstd::cout &lt;&lt; x;       // 100</code></pre><ul><li><code>&x</code> — "address-of" operator, gives x\'s memory address</li><li><code>*ptr</code> — "dereference" operator, gets the value at the address ptr holds</li><li><code>int*</code> — the type "pointer to int"</li></ul><p><strong>VS Code tip:</strong> The debugger (F5) lets you inspect pointer addresses and values in the Watch panel. Set a breakpoint, press F5, and add `ptr` and `*ptr` to the watch window.</p>'
        },
        {
            id: 'pointers-arrays',
            title: '7.2 Pointers and Arrays',
            html: '<p>Array names are essentially pointers to their first element:</p><pre data-lang="cpp"><code>int arr[3] = {10, 20, 30};\nint* ptr = arr;         // same as &arr[0]\n\nstd::cout &lt;&lt; *ptr;       // 10\nstd::cout &lt;&lt; *(ptr + 1); // 20 (pointer arithmetic)\nstd::cout &lt;&lt; *(ptr + 2); // 30</code></pre><p><strong>Pointer arithmetic:</strong> <code>ptr + 1</code> doesn\'t add 1 byte — it adds <code>sizeof(int)</code> bytes (4 bytes typically), moving to the next int in memory.</p><pre data-lang="cpp"><code>// These are equivalent:\narr[i]\n*(arr + i)\n*(ptr + i)\nptr[i]</code></pre>'
        },
        {
            id: 'nullptr',
            title: '7.3 nullptr',
            html: '<p><code>nullptr</code> is a special value meaning "points to nothing":</p><pre data-lang="cpp"><code>int* ptr = nullptr;\n\nif (ptr != nullptr) {\n    std::cout &lt;&lt; *ptr;  // safe — only dereferences if not null\n}</code></pre><p>Always initialize pointers. Uninitialized pointers contain garbage addresses — dereferencing them causes crashes or silent corruption.</p><p>Never use <code>NULL</code> or <code>0</code> for null pointers in modern C++ — use <code>nullptr</code>. It\'s type-safe.</p>'
        },
        {
            id: 'references',
            title: '7.4 References',
            html: '<p>A <strong>reference</strong> is an alias for another variable:</p><pre data-lang="cpp"><code>int x = 10;\nint& ref = x;   // ref is now an alias for x\n\nref = 20;       // x is now 20\nstd::cout &lt;&lt; x;  // 20</code></pre><p>Key differences from pointers:</p><table><thead><tr><th>Pointer</th><th>Reference</th></tr></thead><tbody><tr><td>Can be null (<code>nullptr</code>)</td><td>Must reference a valid variable</td></tr><tr><td>Can be reassigned to point elsewhere</td><td>Cannot be reassigned (always refers to same variable)</td></tr><tr><td>Needs <code>*</code> to dereference</td><td>Used directly, no special syntax</td></tr><tr><td>Has its own memory address</td><td>Shares the address of the referenced variable</td></tr></tbody></table>'
        },
        {
            id: 'pass-by',
            title: '7.5 Pass by Value, Reference, Pointer',
            html: '<pre data-lang="cpp"><code>// Pass by value — copy is made, original unchanged\nvoid addOne(int x) { x++; }\n\n// Pass by reference — original IS modified\nvoid addOneRef(int& x) { x++; }\n\n// Pass by pointer — original CAN be modified via dereference\nvoid addOnePtr(int* x) { (*x)++; }\n\nint main() {\n    int a = 5, b = 5, c = 5;\n    addOne(a);       // a is still 5\n    addOneRef(b);    // b is now 6\n    addOnePtr(&c);   // c is now 6\n}</code></pre><p>Use pass-by-reference for: large objects (avoid copying), when you need to modify the argument, or when the argument is optional (with default). Use <code>const&</code> when you want to avoid copying but NOT modify: <code>void print(const std::string& s)</code>.</p>'
        }
    ],
    tasks: [
        {
            id: '7-1', title: 'Swap with Pointers', type: 'write',
            starterCode: '// Write: void swap(int* a, int* b)\n// Swaps the values pointed to by a and b\n// In main, test it\n\n',
            description: 'Implement swap using pointers. The function takes two int pointers and swaps the values they point to.',
            exampleOutput: 'Before: a=3, b=7\nAfter: a=7, b=3',
            checks: [
                { pattern: 'void\\s+swap\\s*\\(\\s*int\\s*\\*\\s*\\w+\\s*,\\s*int\\s*\\*\\s*\\w+', message: 'Declare void swap(int* a, int* b).' },
                { pattern: '\\*\\w+\\s*=', message: 'Dereference and assign to swap.' },
                { pattern: 'swap\\s*\\(\\s*&', message: 'Call swap with &a, &b.' },
                { pattern: 'std::cout\\s*<<.*(Before|After|before|after)', message: 'Print before and after.' }
            ],
            hints: ['void swap(int* a, int* b) {', 'int temp = *a;', '*a = *b;', '*b = temp;', 'swap(&a, &b);']
        },
        {
            id: '7-2', title: 'Find Max with Pointer', type: 'write',
            starterCode: '// Write: int* findMax(int arr[], int size)\n// Returns a POINTER to the largest element in the array\n// In main, print the max value using the returned pointer\n\n',
            description: 'Return a pointer to the max element in an array.',
            exampleOutput: 'Max: 95',
            checks: [
                { pattern: 'int\\s*\\*\\s*findMax\\s*\\(', message: 'Return type should be int*.' },
                { pattern: 'int\\s+\\w+\\s*\\[\\s*\\]|int\\s+\\w+\\s*\\*\\s*\\w+\\s*,\\s*int', message: 'Accept an array and size parameter.' },
                { pattern: 'return\\s+\\w+\\s*\\+|return\\s+&\\s*\\w+', message: 'Return a pointer (address of element or pointer + offset).' },
                { pattern: '\\*\\s*findMax', message: 'Dereference the returned pointer to print the value.' }
            ],
            hints: ['int* findMax(int arr[], int size) {', 'int* maxPtr = &arr[0];', 'for (int i = 1; i < size; i++) { if (arr[i] > *maxPtr) maxPtr = &arr[i]; }', 'return maxPtr;', 'cout << "Max: " << *findMax(arr, 5) << endl;']
        },
        {
            id: '7-3', title: 'Swap with References', type: 'write',
            starterCode: '// Write: void swapRef(int& a, int& b)\n// Same as the pointer swap but using references\n// Compare: no * or & needed in the function body or call\n\n',
            description: 'Implement swap again, but using references instead of pointers.',
            exampleOutput: 'Before: a=10, b=20\nAfter: a=20, b=10',
            checks: [
                { pattern: 'void\\s+swapRef\\s*\\(\\s*int\\s*&\\s*\\w+\\s*,\\s*int\\s*&\\s*\\w+', message: 'Declare void swapRef(int& a, int& b).' },
                { pattern: '\\btemp\\b', message: 'Use a temp variable to swap.' },
                { pattern: 'swapRef\\s*\\(\\s*\\w+\\s*,\\s*\\w+', message: 'Call swapRef(a, b) — no & needed.' },
                { pattern: 'std::cout\\s*<<.*(Before|After)', message: 'Print before/after.' }
            ],
            hints: ['void swapRef(int& a, int& b) { int temp = a; a = b; b = temp; }', 'Notice: no * or & in the body — references are used like normal variables.', 'swapRef(a, b); — no & needed at the call site either.']
        }
    ],
    quiz: [
        {
            q: 'Given int x = 42; what does &x give you?',
            options: [
                'The value of x',
                'The size of x in bytes',
                'The memory address of x'
            ],
            answer: 2
        },
        {
            q: 'What does *ptr do when ptr is a pointer?',
            options: [
                'Gets the value stored at the address ptr holds (dereference)',
                'Gets the address of ptr itself',
                'Multiplies ptr by 2'
            ],
            answer: 0
        },
        {
            q: 'Which statement about references is true?',
            options: [
                'A reference can be null and can be reassigned',
                'A reference is an alias for another variable and can never be reassigned',
                'A reference needs * to be dereferenced'
            ],
            answer: 1
        },
        {
            q: 'What happens to the original argument with void addOne(int& x) { x++; }?',
            options: [
                'A copy is made and the original is unchanged',
                'The original is modified because it is passed by reference',
                'It only works with pointer arguments'
            ],
            answer: 1
        }
    ]
},

// ============================================================
// LESSON 8
// ============================================================
{
    id: 8,
    title: 'Structs and Intro to Classes',
    sections: [
        {
            id: 'structs',
            title: '8.1 Structs',
            html: '<p>A <strong>struct</strong> groups related variables together:</p><pre data-lang="cpp"><code>#include &lt;iostream&gt;\n#include &lt;string&gt;\n\nstruct Student {\n    std::string name;\n    int age;\n    double gpa;\n};\n\nint main() {\n    Student s1;\n    s1.name = "Alice";\n    s1.age = 20;\n    s1.gpa = 3.8;\n\n    std::cout &lt;&lt; s1.name &lt;&lt; ", age " &lt;&lt; s1.age &lt;&lt; std::endl;\n\n    // Initialize all at once:\n    Student s2 = {"Bob", 21, 3.5};\n    return 0;\n}</code></pre><p>Use <code>.</code> to access members. Everything in a struct is <code>public</code> by default — anyone can read/write the members.</p>'
        },
        {
            id: 'struct-functions',
            title: '8.2 Structs with Functions',
            html: '<p>You can write functions that take structs as parameters:</p><pre data-lang="cpp"><code>void printStudent(const Student& s) {\n    std::cout &lt;&lt; s.name &lt;&lt; " (age " &lt;&lt; s.age\n              &lt;&lt; ", GPA " &lt;&lt; s.gpa &lt;&lt; ")" &lt;&lt; std::endl;\n}\n\nStudent makeStudent(std::string name, int age, double gpa) {\n    Student s;\n    s.name = name;\n    s.age = age;\n    s.gpa = gpa;\n    return s;\n}</code></pre><p>Pass structs by <code>const&</code> to avoid copying — structs can be large.</p>'
        },
        {
            id: 'classes',
            title: '8.3 Classes — The Basics',
            html: '<p>A <strong>class</strong> is like a struct but with <strong>access control</strong>:</p><pre data-lang="cpp"><code>class Rectangle {\nprivate:                    // only member functions can access\n    double width;\n    double height;\n\npublic:                     // anyone can access\n    void setDimensions(double w, double h) {\n        width = w;\n        height = h;\n    }\n\n    double area() {\n        return width * height;\n    }\n\n    double getWidth() { return width; }\n    double getHeight() { return height; }\n};</code></pre><ul><li><code>private</code> — only the class\'s own functions can see these members</li><li><code>public</code> — anyone can access</li><li>This is <strong>encapsulation</strong> — you control how internal data is accessed and modified</li></ul><p><strong>VS Code tip:</strong> After typing <code>rect.</code>, IntelliSense shows only the public members. Private members are hidden from the outside — same as the compiler enforces.</p>'
        },
        {
            id: 'constructors',
            title: '8.4 Constructors',
            html: '<p>A <strong>constructor</strong> is a special function called automatically when an object is created. It has the same name as the class and no return type:</p><pre data-lang="cpp"><code>class Rectangle {\nprivate:\n    double width, height;\npublic:\n    // Constructor — initializes the object\n    Rectangle(double w, double h) {\n        width = w;\n        height = h;\n    }\n\n    // Default constructor (no arguments)\n    Rectangle() {\n        width = 1.0;\n        height = 1.0;\n    }\n\n    double area() { return width * height; }\n};\n\nint main() {\n    Rectangle r1(3, 4);   // uses parameterized constructor\n    Rectangle r2;          // uses default constructor\n}</code></pre><p>If you don\'t write any constructor, C++ generates a default one that does nothing. But if you write a parameterized constructor, the default one disappears — you must write it yourself if you need it.</p>'
        }
    ],
    tasks: [
        {
            id: '8-1', title: 'Student Struct', type: 'write',
            starterCode: '// Define a struct Student with: name (string), age (int), grades (int[5])\n// Write a function: double averageGrade(const Student& s)\n// In main, create a student, set values, print their average\n\n',
            description: 'Create a Student struct with an array of grades and a function to calculate the average.',
            exampleOutput: 'Alice\'s average: 85.4',
            checks: [
                { pattern: 'struct\\s+Student\\s*\\{', message: 'Define a Student struct.' },
                { pattern: 'std::string\\s+name|int\\s+grades\\s*\\[', message: 'Include name and grades array.' },
                { pattern: 'double\\s+averageGrade', message: 'Declare the averageGrade function.' },
                { pattern: 'const\\s+Student\\s*&', message: 'Pass Student by const reference.' },
                { pattern: 'averageGrade\\s*\\(', message: 'Call averageGrade in main.' },
                { pattern: 'std::cout\\s*<<', message: 'Print the result.' }
            ],
            hints: ['struct Student { string name; int age; int grades[5]; };', 'double averageGrade(const Student& s) { double sum=0; for(int g : s.grades) sum+=g; return sum/5.0; }', 'Student s; s.name = "Alice"; s.grades = {90,80,85,88,84};']
        },
        {
            id: '8-2', title: 'Rectangle Class', type: 'write',
            starterCode: '// Define a class Rectangle with:\n// - private: width, height (double)\n// - public: constructor, setDimensions(), area(), getPerimeter()\n// In main, create a Rectangle and print its area and perimeter\n\n',
            description: 'Build a Rectangle class with private data and public member functions.',
            exampleOutput: 'Area: 12\nPerimeter: 14',
            checks: [
                { pattern: 'class\\s+Rectangle\\s*\\{', message: 'Define the Rectangle class.' },
                { pattern: 'private\\s*:', message: 'Have a private section.' },
                { pattern: 'public\\s*:', message: 'Have a public section.' },
                { pattern: 'double\\s+width|double\\s+height', message: 'Declare width and height as private members.' },
                { pattern: 'Rectangle\\s*\\(', message: 'Have a constructor.' },
                { pattern: 'double\\s+area\\s*\\(', message: 'Have an area() function.' },
                { pattern: 'perimeter|Perimeter|getPerimeter', message: 'Have a perimeter function.' },
                { pattern: 'Rectangle\\s+\\w+\\s*\\(', message: 'Create a Rectangle object in main.' }
            ],
            hints: ['class Rectangle {', 'private: double width, height;', 'public: Rectangle(double w, double h) : width(w), height(h) {}', 'double area() { return width * height; }', 'double getPerimeter() { return 2 * (width + height); }']
        },
        {
            id: '8-3', title: 'Bank Account Class', type: 'write',
            starterCode: '// Define a class BankAccount with:\n// - private: balance (double), owner (string)\n// - public: constructor, deposit(double), withdraw(double), getBalance()\n// withdraw should NOT allow negative balance (print "Insufficient funds" and don\'t withdraw)\n\n',
            description: 'Build a BankAccount class that prevents overdrafts.',
            exampleOutput: 'Balance: 100\nAfter deposit 50: 150\nAfter withdraw 200: Insufficient funds\nBalance: 150',
            checks: [
                { pattern: 'class\\s+BankAccount\\s*\\{', message: 'Define the BankAccount class.' },
                { pattern: 'private\\s*:', message: 'Have a private section.' },
                { pattern: 'double\\s+balance', message: 'Have a private balance.' },
                { pattern: 'void\\s+deposit\\s*\\(', message: 'Have a deposit function.' },
                { pattern: 'void\\s+withdraw\\s*\\(', message: 'Have a withdraw function.' },
                { pattern: 'if\\s*\\(.*balance', message: 'Check balance before withdrawing.' },
                { pattern: 'getBalance', message: 'Have a getBalance function.' },
                { pattern: 'BankAccount\\s+\\w+\\s*\\(', message: 'Create an account in main.' }
            ],
            hints: ['void deposit(double amount) { balance += amount; }', 'void withdraw(double amount) { if (amount > balance) { cout << "Insufficient funds" << endl; } else { balance -= amount; } }', 'double getBalance() { return balance; }']
        }
    ],
    quiz: [
        {
            q: 'By default, members of a struct are...',
            options: [
                'private',
                'public — anyone can read or write the members directly',
                'protected'
            ],
            answer: 1
        },
        {
            q: 'What does a constructor do?',
            options: [
                'It is called automatically when an object is created, to initialize it',
                'It destroys the object when no longer needed',
                'It is only used for reading files'
            ],
            answer: 0
        },
        {
            q: 'In a class, what does private: do?',
            options: [
                'Makes the members accessible everywhere',
                'Deletes the members from the class',
                'Hides the members so only the class\'s own functions can access them'
            ],
            answer: 2
        },
        {
            q: 'If you write a parameterized constructor, what happens to the default one?',
            options: [
                'Both can always coexist automatically',
                'The default one disappears — you must write it yourself if you need it',
                'The parameterized one is ignored'
            ],
            answer: 1
        }
    ]
},

// ============================================================
// LESSON 9
// ============================================================
{
    id: 9,
    title: 'Vectors and STL Intro',
    sections: [
        {
            id: 'why-vectors',
            title: '9.1 Why Vectors?',
            html: '<p>Arrays have fixed size — you must know the size at compile time. <strong><code>std::vector</code></strong> is a dynamic array that grows and shrinks as needed:</p><pre data-lang="cpp"><code>#include &lt;vector&gt;\n\nstd::vector&lt;int&gt; v;              // empty vector\nstd::vector&lt;int&gt; v = {1,2,3};    // initialized\nstd::vector&lt;int&gt; v(10, 0);       // 10 elements, all 0\nstd::vector&lt;int&gt; v(5);           // 5 elements, default (0 for int)</code></pre><p>Vectors manage their own memory. When they grow beyond capacity, they automatically allocate a larger buffer and copy elements. This is why <code>push_back</code> is amortized O(1) — most of the time it\'s instant, occasionally it copies.</p>'
        },
        {
            id: 'vector-operations',
            title: '9.2 Vector Operations',
            html: '<pre data-lang="cpp"><code>std::vector&lt;int&gt; v = {10, 20, 30};\n\nv.push_back(40);       // add to end: {10,20,30,40}\nv.pop_back();          // remove last: {10,20,30}\nv.size();              // 3\nv.empty();             // false\nv[0];                  // 10 (no bounds check)\nv.at(0);               // 10 (with bounds check — throws if out of range)\nv.front();             // 10 (first element)\nv.back();              // 30 (last element)\nv.clear();             // remove all elements</code></pre><p>Prefer <code>v.at(i)</code> over <code>v[i]</code> in debug builds — it catches out-of-bounds access immediately instead of causing undefined behavior.</p>'
        },
        {
            id: 'iterating-vectors',
            title: '9.3 Iterating Vectors',
            html: '<pre data-lang="cpp"><code>std::vector&lt;int&gt; v = {5, 10, 15, 20};\n\n// Range-based for (preferred)\nfor (int x : v) {\n    std::cout &lt;&lt; x &lt;&lt; " ";\n}\n\n// Index-based for\nfor (size_t i = 0; i &lt; v.size(); i++) {\n    std::cout &lt;&lt; v[i] &lt;&lt; " ";\n}\n\n// Modify elements — use &\nfor (int& x : v) {\n    x *= 2;   // doubles every element\n}</code></pre><p>Use <code>const auto&</code> for read-only iteration over complex types to avoid copies: <code>for (const auto& s : stringVector)</code>.</p>'
        },
        {
            id: 'algorithms',
            title: '9.4 STL Algorithms',
            html: '<p>The <code>&lt;algorithm&gt;</code> header provides powerful functions that work with vectors:</p><pre data-lang="cpp"><code>#include &lt;algorithm&gt;\n#include &lt;numeric&gt;\n\nstd::vector&lt;int&gt; v = {5, 2, 8, 1, 9};\n\n// Sort\nstd::sort(v.begin(), v.end());         // {1,2,5,8,9}\nstd::sort(v.begin(), v.end(), std::greater&lt;int&gt;()); // descending\n\n// Find\nauto it = std::find(v.begin(), v.end(), 5);\nif (it != v.end()) {\n    std::cout &lt;&lt; "Found at index " &lt;&lt; (it - v.begin());\n}\n\n// Count\nint c = std::count(v.begin(), v.end(), 5);\n\n// Sum\nint sum = std::accumulate(v.begin(), v.end(), 0);\n\n// Reverse\nstd::reverse(v.begin(), v.end());</code></pre><p>These are more efficient and less error-prone than writing your own loops. The <code>.begin()</code> and <code>.end()</code> give iterators (pointers to start and past-the-end).</p>'
        }
    ],
    tasks: [
        {
            id: '9-1', title: 'Vector Basics', type: 'write',
            starterCode: '// Read numbers until the user enters 0 (don\'t include the 0)\n// Store them in a vector, then print them in reverse order\n\n',
            description: 'Read numbers into a vector until 0 is entered, then print in reverse.',
            exampleOutput: 'Enter numbers (0 to stop): 3 7 1 9 0\n9 1 7 3',
            checks: [
                { pattern: '#include\\s*<vector>', message: 'Include <vector>.' },
                { pattern: 'std::vector\\s*<', message: 'Declare a vector.' },
                { pattern: 'push_back\\s*\\(', message: 'Use push_back to add elements.' },
                { pattern: 'while\\s*\\(|for\\s*\\(', message: 'Loop to read input.' },
                { pattern: 'std::cout\\s*<<', message: 'Print the results.' }
            ],
            hints: ['vector<int> v; int n; while(cin >> n && n != 0) { v.push_back(n); }', 'Print in reverse: for (int i = v.size()-1; i >= 0; i--) cout << v[i] << " ";', 'Or: use std::reverse then print.']
        },
        {
            id: '9-2', title: 'Remove Duplicates', type: 'write',
            starterCode: '// Read integers into a vector (until 0)\n// Remove all duplicates, keep only the first occurrence of each value\n// Print the result\n// Hint: for each element, check if it appeared earlier\n\n',
            description: 'Remove duplicate values from a vector, keeping first occurrences.',
            exampleOutput: 'Enter numbers: 3 5 3 7 5 9 0\n3 5 7 9',
            checks: [
                { pattern: 'std::vector\\s*<', message: 'Use a vector.' },
                { pattern: 'push_back', message: 'Add elements with push_back.' },
                { pattern: 'for\\s*\\(|while\\s*\\(', message: 'Use a loop to process.' },
                { pattern: 'find|\\bfind\\b|count|erase', message: 'Use some strategy to detect/remove duplicates.' },
                { pattern: 'std::cout\\s*<<', message: 'Print the result.' }
            ],
            hints: ['Create a second vector "result".', 'For each element in the input, check if it\'s already in result using std::find.', 'if (find(result.begin(), result.end(), x) == result.end()) result.push_back(x);', 'Print result.']
        },
        {
            id: '9-3', title: 'Sort and Search', type: 'write',
            starterCode: '// Read integers into a vector (until 0)\n// Sort them using std::sort\n// Print the sorted vector\n// Then ask for a value to search, use std::find, print if found\n\n',
            description: 'Sort a vector and implement search using <code>std::find</code>.',
            exampleOutput: 'Numbers: 8 3 6 1 9 0\nSorted: 1 3 6 8 9\nSearch for: 6\nFound 6 at index 2',
            checks: [
                { pattern: '#include\\s*<algorithm>', message: 'Include <algorithm>.' },
                { pattern: 'std::sort\\s*\\(', message: 'Use std::sort.' },
                { pattern: 'std::find\\s*\\(', message: 'Use std::find.' },
                { pattern: '\\.begin\\(\\).*\\.end\\(\\)', message: 'Use begin()/end() iterators.' },
                { pattern: 'std::cout\\s*<<.*(Sorted|sorted|Found|found)', message: 'Print sorted results and search outcome.' }
            ],
            hints: ['sort(v.begin(), v.end());', 'auto it = find(v.begin(), v.end(), target);', 'if (it != v.end()) cout << "Found at index " << (it - v.begin());', 'else cout << "Not found";']
        }
    ],
    quiz: [
        {
            q: 'Compared to a fixed array, what is std::vector?',
            options: [
                'A fixed-size array with extra syntax',
                'A dynamic array that grows and shrinks as needed',
                'A pointer to the first element'
            ],
            answer: 1
        },
        {
            q: 'Which vector operation adds an element to the end?',
            options: [
                'pop_back()',
                'clear()',
                'push_back() — appends an element to the end'
            ],
            answer: 2
        },
        {
            q: 'How does v.at(i) differ from v[i]?',
            options: [
                'They are identical',
                'at() performs bounds checking and throws an exception if the index is out of range',
                'at() is faster than v[i]'
            ],
            answer: 1
        },
        {
            q: 'What does std::sort(v.begin(), v.end()) do?',
            options: [
                'Sorts the elements in ascending order',
                'Reverses the vector',
                'Removes all duplicates'
            ],
            answer: 0
        }
    ]
},

// ============================================================
// LESSON 10
// ============================================================
{
    id: 10,
    title: 'File I/O and Capstone Project',
    sections: [
        {
            id: 'file-basics',
            title: '10.1 File I/O Basics',
            html: '<p>C++ uses <code>std::ofstream</code> for writing and <code>std::ifstream</code> for reading:</p><pre data-lang="cpp"><code>#include &lt;fstream&gt;\n\n// Writing\nstd::ofstream outFile("output.txt");\nif (outFile.is_open()) {\n    outFile &lt;&lt; "Hello, file!" &lt;&lt; std::endl;\n    outFile.close();\n} else {\n    std::cout &lt;&lt; "Failed to open file." &lt;&lt; std::endl;\n}</code></pre><ul><li>Always check <code>is_open()</code> — the file might not exist or you might not have permission</li><li><code>close()</code> is automatic when the variable goes out of scope, but explicit close is good practice</li><li>File paths are relative to where you run the program from</li></ul>'
        },
        {
            id: 'reading-files',
            title: '10.2 Reading Files',
            html: '<pre data-lang="cpp"><code>#include &lt;fstream&gt;\n#include &lt;string&gt;\n\nstd::ifstream inFile("data.txt");\nif (inFile.is_open()) {\n    std::string line;\n    while (std::getline(inFile, line)) {\n        std::cout &lt;&lt; line &lt;&lt; std::endl;\n    }\n    inFile.close();\n} else {\n    std::cout &lt;&lt; "File not found." &lt;&lt; std::endl;\n}</code></pre><p>Reading approaches:</p><ul><li><code>std::getline(inFile, line)</code> — read line by line (best for text)</li><li><code>inFile >> value</code> — read word by word or number by number (stops at whitespace, like cin)</li><li><code>inFile.get(c)</code> — read single characters</li></ul><p><strong>VS Code tip:</strong> The Explorer panel shows files in your project. You can click output files to verify what your program wrote. Use the integrated terminal to run your program and see the file appear.</p>'
        },
        {
            id: 'appending',
            title: '10.3 Appending to Files',
            html: '<p>By default, <code>ofstream</code> overwrites the file. To <strong>append</strong>:</p><pre data-lang="cpp"><code>#include &lt;fstream&gt;\n\n// Second argument: ios::app means append mode\nstd::ofstream outFile("log.txt", std::ios::app);\nif (outFile.is_open()) {\n    outFile &lt;&lt; "New entry" &lt;&lt; std::endl;\n    outFile.close();\n}</code></pre><p>Other modes: <code>ios::in</code> (read), <code>ios::out</code> (write), <code>ios::binary</code> (binary mode). You can combine with <code>|</code>: <code>ios::out | ios::binary</code>.</p>'
        },
        {
            id: 'capstone',
            title: '10.4 Capstone: Student Grade Manager',
            html: '<p>For the final task, you\'ll build a small program that:</p><ol><li>Keeps a list of students (name + grade) in a vector</li><li>Can add students, display all students, and calculate the class average</li><li>Saves the student list to a file when done</li><li>Loads the student list from the file on startup (if it exists)</li></ol><p>This combines: structs/classes, vectors, file I/O, loops, conditionals, and functions — everything from the course.</p><p><strong>VS Code tip:</strong> Use <code>Ctrl+P</code> to quickly open files. If your program creates "students.txt", press <code>Ctrl+P</code>, type "students.txt", and verify the output. The Problems panel (<code>Ctrl+Shift+M</code>) helps catch all errors before you compile.</p><h3>Suggested structure</h3><pre data-lang="cpp"><code>struct Student { std::string name; double grade; };\n\nvoid addStudent(std::vector&lt;Student&gt;& students);\nvoid displayStudents(const std::vector&lt;Student&gt;& students);\ndouble classAverage(const std::vector&lt;Student&gt;& students);\nvoid saveToFile(const std::vector&lt;Student&gt;& students, const std::string& filename);\nvoid loadFromFile(std::vector&lt;Student&gt;& students, const std::string& filename);</code></pre>'
        }
    ],
    tasks: [
        {
            id: '10-1', title: 'Write to File', type: 'write',
            starterCode: '// Write 5 lines of text to a file called "output.txt"\n// Each line should be numbered: "Line 1: Hello", "Line 2: World", etc.\n// After writing, print "Written to output.txt"\n\n',
            description: 'Write numbered lines to a file using <code>std::ofstream</code>.',
            exampleOutput: 'Written to output.txt',
            checks: [
                { pattern: '#include\\s*<fstream>', message: 'Include <fstream>.' },
                { pattern: 'std::ofstream\\s*\\(', message: 'Create an ofstream.' },
                { pattern: '"output\\.txt"', message: 'Open "output.txt".' },
                { pattern: 'is_open\\s*\\(', message: 'Check if the file opened successfully.' },
                { pattern: 'for\\s*\\(', message: 'Use a loop to write 5 lines.' },
                { pattern: 'outFile\\s*<<|<<\\s*std::endl', message: 'Write to the file with <<.' },
                { pattern: 'close\\s*\\(\\)', message: 'Close the file.' }
            ],
            hints: ['#include <fstream>', 'ofstream out("output.txt");', 'if (out.is_open()) { for(int i=1;i<=5;i++) out << "Line " << i << ": ..." << endl; }', 'out.close();']
        },
        {
            id: '10-2', title: 'Read from File', type: 'edit',
            starterCode: '#include <iostream>\n#include <fstream>\n#include <string>\n\nint main() {\n    // TODO: Open "output.txt" for reading\n\n\n    // TODO: Read and print each line using getline\n\n\n    // TODO: Count and print the total number of lines\n\n\n    return 0;\n}',
            description: 'Read the file you created in task 10-1, print all lines, then print the line count.',
            exampleOutput: 'Line 1: Hello\nLine 2: World\n...\nTotal lines: 5',
            checks: [
                { pattern: 'std::ifstream\\s*\\(', message: 'Create an ifstream.' },
                { pattern: '"output\\.txt"', message: 'Open "output.txt".' },
                { pattern: 'std::getline\\s*\\(.*file|getline\\s*\\(.*in', message: 'Use getline to read lines.' },
                { pattern: 'while\\s*\\(', message: 'Loop until end of file.' },
                { pattern: 'std::cout\\s*<<', message: 'Print the lines.' },
                { pattern: 'close\\s*\\(\\)', message: 'Close the file.' }
            ],
            hints: ['ifstream in("output.txt");', 'string line; int count = 0;', 'while (getline(in, line)) { cout << line << endl; count++; }', 'cout << "Total lines: " << count << endl;']
        },
        {
            id: '10-3', title: 'Student Grade Manager', type: 'write',
            starterCode: '// Build a student grade manager:\n// - struct Student { string name; double grade; }\n// - vector<Student> to store students\n// - Menu loop: 1) Add student  2) Display all  3) Class average  4) Save & Exit\n// - Save to "students.txt" in format: "name grade" per line\n// - On startup, load from "students.txt" if it exists\n\n',
            description: 'The capstone. Combine everything: structs, vectors, file I/O, loops, functions. Build an interactive student manager with a menu.',
            exampleOutput: '1) Add student\n2) Display all\n3) Class average\n4) Save & exit\nChoice: 1\nName: Alice\nGrade: 90\n1) Add student\n2) Display all\n3) Class average\n4) Save & exit\nChoice: 2\nAlice: 90\n1) Add student\n2) Display all\n3) Class average\n4) Save & exit\nChoice: 4\nSaved to students.txt',
            checks: [
                { pattern: 'struct\\s+Student\\s*\\{', message: 'Define a Student struct.' },
                { pattern: 'std::vector\\s*<\\s*Student\\s*>', message: 'Use a vector of Students.' },
                { pattern: 'std::ofstream\\s*\\(', message: 'Write to a file (save).' },
                { pattern: 'std::ifstream\\s*\\(', message: 'Read from a file (load).' },
                { pattern: 'while\\s*\\(.*true|while\\s*\\(1|for\\s*\\(;;', message: 'Have a menu loop.' },
                { pattern: 'std::cin\\s*>>\\s*choice|switch\\s*\\(', message: 'Handle user menu choice.' },
                { pattern: 'push_back\\s*\\(', message: 'Add students to the vector.' },
                { pattern: 'std::cout\\s*<<.*[Aa]verage', message: 'Calculate and display class average.' }
            ],
            hints: ['Start with: vector<Student> students; int choice;', 'Wrap everything in while(true) { show menu; cin >> choice; switch(choice) {...} }', 'For save: ofstream out("students.txt"); for(auto& s : students) out << s.name << " " << s.grade << endl;', 'For load: ifstream in("students.txt"); Student s; while(in >> s.name >> s.grade) students.push_back(s);', 'For average: double sum=0; for(auto& s : students) sum+=s.grade; cout << sum/students.size();']
        }
    ],
    quiz: [
        {
            q: 'What should you always check before reading from or writing to a file stream?',
            options: [
                'That the file stream opened successfully with is_open()',
                'That the file is empty',
                'That ios::app is set'
            ],
            answer: 0
        },
        {
            q: 'By default, what does std::ofstream do when it opens an existing file?',
            options: [
                'Appends new content to the end',
                'Overwrites the file from the beginning',
                'Throws an error'
            ],
            answer: 1
        },
        {
            q: 'How do you read a text file line by line?',
            options: [
                'while (std::getline(inFile, line)) { ... }',
                'for (int i = 0; i < file; i++) { ... }',
                'inFile.readAll();'
            ],
            answer: 0
        },
        {
            q: 'How do you open a file in append mode?',
            options: [
                'ofstream out("log.txt", "a");',
                'Append out("log.txt");',
                'ofstream out("log.txt", std::ios::app);'
            ],
            answer: 2
        }
    ]
}

];