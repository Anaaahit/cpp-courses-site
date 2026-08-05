export function validateCode(task, code) {
    var errors = [];
    var failedIndices = [];
    if (!task.checks || task.checks.length === 0) {
        return { passed: true, errors: [], failedIndices: [] };
    }
    var strippedCode = stripComments(code);
    task.checks.forEach(function (check, i) {
        try {
            var regex = new RegExp(check.pattern, 'm');
            if (!regex.test(strippedCode)) {
                errors.push(check.message);
                failedIndices.push(i);
            }
        } catch (e) {
            console.warn('Bad pattern in task ' + task.id + ' check ' + i + ':', check.pattern);
        }
    });
    return { passed: errors.length === 0, errors: errors, failedIndices: failedIndices };
}

export function getSimulatedOutput(task) {
    if (task.exampleOutput) return task.exampleOutput;
    return '(No example output)';
}

/**
 * Extract actual output from cout statements in user's code.
 * Returns the extracted string, or null if it can't determine output.
 */
export function extractOutputFromCode(code) {
    var stripped = stripComments(code);
    var lines = [];

    // Match each cout statement (up to the semicolon)
    var coutRegex = /std::cout\s*<<([^;]+);/g;
    var match;
    var totalParts = 0;
    var stringParts = 0;

    while ((match = coutRegex.exec(stripped)) !== null) {
        var expr = match[1];
        var lineParts = [];

        // Extract string literals from the expression
        var strRegex = /"((?:[^"\\]|\\.)*)"/g;
        var strMatch;
        while ((strMatch = strRegex.exec(expr)) !== null) {
            var s = strMatch[1];
            s = s.replace(/\\n/g, '\n');
            s = s.replace(/\\t/g, '\t');
            s = s.replace(/\\\\/g, '\\');
            s = s.replace(/\\"/g, '"');
            s = s.replace(/\\0/g, '\0');
            lineParts.push(s);
            stringParts++;
        }

        // Detect non-string parts (variables, numbers, endl)
        // Remove all string literals and << from the expression, check what's left
        var withoutStrings = expr.replace(/"(?:[^"\\]|\\.)*"/g, '');
        withoutStrings = withoutStrings.replace(/<<\s*/g, '');
        withoutStrings = withoutStrings.replace(/std::endl/g, '');
        withoutStrings = withoutStrings.replace(/\\n/g, '');
        withoutStrings = withoutStrings.trim();

        // If there are non-string parts, try to identify simple cases
        if (withoutStrings.length > 0) {
            // Check for simple integer/double literals
            var litRegex = /\b(\d+\.?\d*)\b/g;
            var litMatch;
            while ((litMatch = litRegex.exec(withoutStrings)) !== null) {
                // Insert the literal value at a reasonable position
                // We'll just append it — not perfect but better than nothing
                totalParts++;
            }

            // If there are variable names (not just numbers), we can't resolve them
            var varCheck = withoutStrings.replace(/\b\d+\.?\d*\b/g, '').trim();
            if (varCheck.length > 0) {
                // There are actual variables we can't resolve
                // Try a simple approach: show string parts with <...> for variables
                var fullLine = '';
                var pos = 0;
                var fullExpr = expr;
                var segRegex = /("(?:[^"\\]|\\.)*")|(\b\w+\b)|([^\w"<]+)/g;
                var segMatch;
                while ((segMatch = segRegex.exec(fullExpr)) !== null) {
                    if (segMatch[1]) {
                        // String literal
                        var s = segMatch[1].slice(1, -1);
                        s = s.replace(/\\n/g, '\n');
                        s = s.replace(/\\t/g, '\t');
                        s = s.replace(/\\\\/g, '\\');
                        s = s.replace(/\\"/g, '"');
                        fullLine += s;
                    } else if (segMatch[2]) {
                        var token = segMatch[2];
                        // Skip keywords and std::endl etc
                        if (token === 'std' || token === 'endl' || token === 'boolalpha' ||
                            token === 'noboolalpha' || token === 'flush') continue;
                        // Check if it's a number literal
                        if (/^\d+\.?\d*$/.test(token)) {
                            fullLine += token;
                        } else {
                            // It's a variable — we can't know its value
                            fullLine += '<' + token + '>';
                        }
                    }
                    // Ignore operators and other non-word segments
                }
                if (fullLine.trim().length > 0) {
                    lines.push(fullLine);
                }
                totalParts++;
                continue;
            }
        }

        var joined = lineParts.join('');
        if (joined.length > 0) {
            lines.push(joined);
        }
        totalParts++;
    }

    // Also check for printf (less common in this course but just in case)
    var printfRegex = /printf\s*\(\s*"((?:[^"\\]|\\.)*)"\s*(?:,\s*([^)]+))?\s*\)/g;
    while ((match = printfRegex.exec(stripped)) !== null) {
        var fmt = match[1];
        var args = match[2] || '';
        fmt = fmt.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\\\/g, '\\');
        // Simple %d/%s replacement with <arg>
        fmt = fmt.replace(/%[difs]/g, '<arg>');
        lines.push(fmt);
        totalParts++;
        stringParts++;
    }

    if (lines.length === 0) return null;

    var result = lines.join('\n');

    // If the result is mostly non-string (lots of <variable>), still return it
    // The caller can decide whether to use it or fall back to example
    return result;
}

function stripComments(code) {
    var result = '';
    var i = 0;
    var inString = false;
    var stringChar = '';
    while (i < code.length) {
        if (!inString && (code[i] === '"' || code[i] === "'")) {
            inString = true;
            stringChar = code[i];
            result += code[i];
            i++;
            continue;
        }
        if (inString) {
            if (code[i] === '\\' && i + 1 < code.length) {
                result += code[i] + code[i + 1];
                i += 2;
                continue;
            }
            if (code[i] === stringChar) {
                inString = false;
            }
            result += code[i];
            i++;
            continue;
        }
        if (code[i] === '/' && i + 1 < code.length && code[i + 1] === '/') {
            while (i < code.length && code[i] !== '\n') i++;
            if (i < code.length) { result += '\n'; i++; }
            continue;
        }
        if (code[i] === '/' && i + 1 < code.length && code[i + 1] === '*') {
            i += 2;
            while (i < code.length && !(code[i] === '*' && i + 1 < code.length && code[i + 1] === '/')) {
                if (code[i] === '\n') result += '\n';
                i++;
            }
            if (i < code.length) i += 2;
            continue;
        }
        result += code[i];
        i++;
    }
    return result;
}