/* ============================================
   Sandbox — JDoodle API with offline fallback
   ============================================ */

const JDOODLE_URL = 'https://api.jdoodle.com/v1/execute';

/**
 * Run code in the sandbox. Tries JDoodle API first, falls back to offline simulation.
 * Returns { output: string, offline: bool, error: string|null }
 */
export async function runSandbox(code) {
    const credentials = getJdoodleCredentials();

    if (credentials.clientId && credentials.clientSecret) {
        try {
            const result = await callJdoodle(code, credentials);
            if (result) return { output: result, offline: false, error: null };
        } catch (e) {
            console.warn('JDoodle API failed, falling back to offline:', e.message);
        }
    }

    // Offline fallback
    const simulated = simulateOffline(code);
    return { output: simulated, offline: true, error: null };
}

/**
 * Call the JDoodle compiler API.
 */
async function callJdoodle(code, credentials) {
    const response = await fetch(JDOODLE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            script: code,
            language: 'cpp',
            versionIndex: '0',
            clientId: credentials.clientId,
            clientSecret: credentials.clientSecret,
        }),
    });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
        throw new Error(data.error);
    }

    // JDoodle returns output and stderr separately
    let output = data.output || '';
    if (data.stderr) {
        output += (output ? '\n' : '') + data.stderr;
    }
    if (data.compileStatus !== 'OK' && data.compileStatus) {
        output = `[Compile Error] ${data.compileStatus}\n${output}`;
    }

    return output || '(no output)';
}

/**
 * Offline simulation — basic pattern matching for simple C++ programs.
 * Extracts string literals from cout statements and concatenates them.
 */
function simulateOffline(code) {
    const lines = [];
    const stripped = code.replace(/\/\/.*$/gm, ''); // strip single-line comments

    // Find all cout statements and extract their string content
    const coutRegex = /std::cout\s*<<\s*([^;]+);/g;
    let match;
    let hasCin = /std::cin\s*>>/.test(stripped);

    while ((match = coutRegex.exec(stripped)) !== null) {
        const expr = match[1];
        const parts = [];

        // Extract string literals
        const strRegex = /"((?:[^"\\]|\\.)*)"/g;
        let strMatch;
        while ((strMatch = strRegex.exec(expr)) !== null) {
            let s = strMatch[1];
            s = s.replace(/\\n/g, '\n');
            s = s.replace(/\\t/g, '\t');
            s = s.replace(/\\\\/g, '\\');
            s = s.replace(/\\"/g, '"');
            parts.push(s);
        }

        // Detect endl or \n at the end
        if (/std::endl\s*$/.test(expr) || /\\n"\s*$/.test(expr)) {
            // endl is already handled by \n replacement in strings
        } else if (!/\\n/.test(expr) && !/std::endl/.test(expr)) {
            // No newline — append to previous line or start new one
        }

        const line = parts.join('');
        if (line) lines.push(line);
    }

    let output = lines.join('\n');

    if (hasCin) {
        output += '\n\n[Offline Mode] This program uses std::cin for input, which cannot be simulated offline. Connect JDoodle API in Settings for full execution.';
    }

    if (!output.trim()) {
        output = '[Offline Mode] No output detected. If your program uses std::cout, make sure you\'re printing something. For programs with std::cin, connect the JDoodle API.';
    }

    return output;
}

function getJdoodleCredentials() {
    try {
        const raw = localStorage.getItem('cpp-course-settings');
        if (raw) {
            const settings = JSON.parse(raw);
            return {
                clientId: settings.jdoodleClientId || '',
                clientSecret: settings.jdoodleClientSecret || '',
            };
        }
    } catch (e) { /* ignore */ }
    return { clientId: '', clientSecret: '' };
}