import { LESSONS, ACHIEVEMENTS } from './lessons.js';
import { validateCode, getSimulatedOutput, extractOutputFromCode } from './validator.js';
import { runSandbox } from './sandbox.js';

let state = {
    currentLesson: null,
    currentView: 'lesson',
    editors: {},
    sandboxEditor: null,
    hintsShown: {},
    lessonStartTime: null,
    fullscreenTaskId: null,
};

function loadProgress() {
    try { return JSON.parse(localStorage.getItem('cpp-course-progress')) || {}; }
    catch { return {}; }
}
function saveProgress(d) {
    try { localStorage.setItem('cpp-course-progress', JSON.stringify(d)); } catch {}
}
function getTaskProgress(id) {
    return loadProgress().tasks?.[id] || { completed: false, attempts: 0, code: null };
}
function setTaskProgress(id, u) {
    const d = loadProgress();
    if (!d.tasks) d.tasks = {};
    d.tasks[id] = { ...getTaskProgress(id), ...u };
    saveProgress(d);
}
function getQuizProgress(lessonId) {
    return loadProgress().quizzes?.[lessonId] || { completed: false, attempts: 0 };
}
function setQuizProgress(lessonId, u) {
    const d = loadProgress();
    if (!d.quizzes) d.quizzes = {};
    d.quizzes[lessonId] = { ...getQuizProgress(lessonId), ...u };
    saveProgress(d);
}
function isLessonCheckpointDone(lesson) {
    if (!lesson.quiz || lesson.quiz.length === 0) return true;
    return getQuizProgress(lesson.id).completed;
}
function getStreak() { return loadProgress().streak || 0; }
function setStreak(v) {
    const d = loadProgress(); d.streak = v; saveProgress(d);
    document.getElementById('streak-count').textContent = v;
}
function getSettings() {
    try { return JSON.parse(localStorage.getItem('cpp-course-settings')) || {}; } catch { return {}; }
}
function saveSettings(s) { localStorage.setItem('cpp-course-settings', JSON.stringify(s)); }

var THEMES = ['forest', 'ocean', 'midnight', 'light'];

function getTheme() {
    var s = getSettings();
    return THEMES.indexOf(s.theme) !== -1 ? s.theme : 'forest';
}
function setTheme(t) {
    var s = getSettings();
    s.theme = t;
    saveSettings(s);
    applyTheme(t);
}
function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    var sel = document.getElementById('theme-select');
    if (sel) sel.value = t;
}

function getUnlockedAchievements() { return loadProgress().achievements || {}; }
function unlockAchievement(id) {
    const d = loadProgress();
    if (!d.achievements) d.achievements = {};
    if (d.achievements[id]) return false;
    d.achievements[id] = { at: Date.now() };
    saveProgress(d);
    return true;
}

document.addEventListener('DOMContentLoaded', function () {
    try { init(); } catch (err) {
        document.getElementById('lesson-text').innerHTML =
            '<h2 style="color:var(--error)">Init Error</h2>' +
            '<pre style="color:var(--error);font-family:var(--font-mono);white-space:pre-wrap">' + err.message + '\n\n' + err.stack + '</pre>';
        console.error(err);
    }
});

function init() {
    applyTheme(getTheme());
    renderSidebar();
    setupEvents();
    document.getElementById('streak-count').textContent = getStreak();
    loadLesson(LESSONS[0].id);
}

function renderSidebar() {
    var nav = document.getElementById('lesson-nav');
    nav.innerHTML = '';
    LESSONS.forEach(function (lesson, idx) {
        var btn = document.createElement('button');
        btn.className = 'sidebar-item';
        btn.dataset.lessonId = lesson.id;
        var done = lesson.tasks.filter(function (t) { return getTaskProgress(t.id).completed; }).length;
        var total = lesson.tasks.length;
        var allDone = done === total;
        var someDone = done > 0;
        var prevDone = idx === 0 || (LESSONS[idx - 1].tasks.every(function (t) { return getTaskProgress(t.id).completed; }) && isLessonCheckpointDone(LESSONS[idx - 1]));
        var locked = !prevDone;
        var sc = '', sv = '';
        if (allDone) { sc = 'completed'; sv = '&#10003;'; }
        else if (someDone) { sc = 'in-progress'; sv = '' + done; }
        else if (locked) { sc = 'locked'; sv = ''; }
        btn.innerHTML = '<span class="lesson-status ' + sc + '">' + sv + '</span><span>L' + lesson.id + ': ' + lesson.title + '</span>';
        if (locked) { btn.style.opacity = '0.4'; btn.style.pointerEvents = 'none'; }
        btn.addEventListener('click', function () { if (!locked) loadLesson(lesson.id); });
        nav.appendChild(btn);
    });
}

function loadLesson(id) {
    var lesson = LESSONS.find(function (l) { return l.id === id; });
    if (!lesson) return;
    state.currentLesson = lesson;
    state.currentView = 'lesson';
    state.editors = {};
    state.hintsShown = {};
    state.lessonStartTime = Date.now();
    document.getElementById('lesson-view').hidden = false;
    document.getElementById('sandbox-view').hidden = true;
    document.querySelectorAll('#lesson-nav .sidebar-item').forEach(function (b) {
        b.classList.toggle('active', parseInt(b.dataset.lessonId) === id);
    });
    var done = lesson.tasks.filter(function (t) { return getTaskProgress(t.id).completed; }).length;
    var total = lesson.tasks.length;
    var pct = total > 0 ? (done / total * 100) : 0;
    document.getElementById('lesson-header').innerHTML =
        '<h1>Lesson ' + lesson.id + ': ' + lesson.title + '</h1>' +
        '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="progress-text">' + done + '/' + total + ' tasks completed</div>';
    var html = '';
    lesson.sections.forEach(function (s) {
        html += '<h2 id="' + s.id + '">' + s.title + '</h2>' + s.html;
    });
    document.getElementById('lesson-text').innerHTML = html;
    renderTasks(lesson);
    renderQuiz(lesson);
    document.getElementById('lesson-scroll').scrollTop = 0;
}

async function renderTasks(lesson) {
    var container = document.getElementById('tasks-section');
    container.innerHTML = '<div class="tasks-heading">Tasks <span class="task-count">' + lesson.tasks.length + ' tasks</span></div>';
    var CM = null;
    try { CM = await importCodeMirror(); } catch (e) { console.warn('CodeMirror unavailable, using textareas'); }
    for (var i = 0; i < lesson.tasks.length; i++) {
        (function (task) {
            var p = getTaskProgress(task.id);
            var savedCode = p.code || task.starterCode;
            var w = document.createElement('div');
            w.className = 'task-window' + (p.completed ? ' completed' : '');
            w.dataset.taskId = task.id;
            w.tabIndex = 0;
            var desc = task.description ? '<div class="task-desc">' + task.description + '</div>' : '';
            var infoText = p.completed ? 'Completed!' : 'Click Run to check your code...';
            w.innerHTML = desc +
                '<div class="task-titlebar">' +
                '<div class="task-tab"><svg class="tab-icon" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 1h7l4 4v9a1 1 0 01-1 1H3a1 1 0 01-1-1V2a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2"/><path d="M10 1v4h4" stroke="currentColor" stroke-width="1.2"/></svg><span>task' + task.id.split('-')[1] + '.cpp</span></div>' +
                '<div class="task-completion-dot"></div></div>' +
                '<div class="task-editor-area" data-editor-target="' + task.id + '"></div>' +
                '<div class="hint-box" data-hint-box="' + task.id + '"></div>' +
                '<div class="task-terminal" data-terminal="' + task.id + '"><span class="terminal-prompt">&gt;</span> <span class="terminal-info">' + infoText + '</span></div>' +
                '<div class="task-statusbar"><div class="task-actions">' +
                '<button class="run-btn" data-run="' + task.id + '"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6V2z"/></svg> Run</button>' +
                '<button class="action-btn-secondary" data-hint="' + task.id + '">Hint</button>' +
                '<span class="fullscreen-hint">F = fullscreen</span>' +
                '<span class="exit-fs-hint">Esc = exit</span>' +
                '</div><div class="statusbar-info">' +
                '<span class="cursor-pos" data-cursor="' + task.id + '">Ln 1, Col 1</span>' +
                '<span class="statusbar-sep">|</span><span>C++</span></div></div>';
            container.appendChild(w);
            var target = w.querySelector('[data-editor-target="' + task.id + '"]');
            if (CM) {
                try {
                    var editor = makeEditor(CM, target, savedCode);
                    state.editors[task.id] = editor;
                    editor.addEventListener('cursorActivity', function () {
                        var pos = editor.state.selection.main.head;
                        var ln = editor.state.doc.lineAt(pos);
                        var el = w.querySelector('[data-cursor="' + task.id + '"]');
                        if (el) el.textContent = 'Ln ' + ln.number + ', Col ' + (pos - ln.from + 1);
                    });
                    editor.addEventListener('update', function () {
                        setTaskProgress(task.id, { code: editor.state.doc.toString() });
                    });
                } catch (e) { makeFallback(target, savedCode, task.id); }
            } else { makeFallback(target, savedCode, task.id); }
        })(lesson.tasks[i]);
    }
}

function renderQuiz(lesson) {
    var el = document.getElementById('quiz-section');
    if (!lesson.quiz || lesson.quiz.length === 0) {
        el.innerHTML = '';
        return;
    }
    var quiz = lesson.quiz;
    var allTasksDone = lesson.tasks.every(function (t) { return getTaskProgress(t.id).completed; });
    var prog = getQuizProgress(lesson.id);
    var html = '<div class="quiz-card">' +
        '<div class="quiz-heading">' +
        '<span class="quiz-icon">Q</span>' +
        '<div><h3>Checkpoint Quiz</h3><span class="quiz-subtitle">Lesson ' + lesson.id + '</span></div>' +
        '</div>';

    if (prog.completed) {
        html += '<div class="quiz-banner pass-banner">&#10003; Checkpoint passed in ' + Math.max(1, prog.attempts) + ' attempt' + (prog.attempts > 1 ? 's' : '') + '. The next lesson is unlocked.</div>';
        el.innerHTML = html + '</div>';
        return;
    }

    if (!allTasksDone) {
        html += '<div class="quiz-banner locked-banner">&#128274; Complete all ' + lesson.tasks.length + ' tasks in this lesson to unlock the checkpoint quiz.</div>';
        el.innerHTML = html + '</div>';
        return;
    }

    html += '<p class="quiz-intro">Answer all questions to pass this checkpoint. You can retry as many times as you like.</p>';
    quiz.forEach(function (q, i) {
        html += '<div class="quiz-question">' +
            '<p class="quiz-q">' + (i + 1) + '. ' + esc(q.q) + '</p>' +
            '<div class="quiz-options">';
        q.options.forEach(function (o, j) {
            html += '<label class="quiz-option" data-quiz-opt="' + i + '">' +
                '<input type="radio" name="quiz-' + i + '" value="' + j + '">' +
                '<span class="quiz-option-letter">' + String.fromCharCode(65 + j) + '.</span>' +
                '<span class="quiz-option-text">' + esc(o) + '</span></label>';
        });
        html += '</div></div>';
    });
    html += '<div class="quiz-actions"><button class="run-btn" data-quiz-submit>Check answers</button></div>' +
        '<div class="quiz-result" id="quiz-result"></div>' +
        '</div>';
    el.innerHTML = html;
}

function submitQuiz(lessonId) {
    var lesson = state.currentLesson;
    if (!lesson || !lesson.quiz) return;
    var quiz = lesson.quiz;
    var correct = 0;
    var unanswered = false;
    quiz.forEach(function (q, i) {
        var checked = document.querySelector('input[name="quiz-' + i + '"]:checked');
        document.querySelectorAll('[data-quiz-opt="' + i + '"]').forEach(function (o, j) {
            o.classList.remove('correct', 'incorrect');
            if (j === q.answer) o.classList.add('correct');
            if (checked && parseInt(checked.value) === j && j !== q.answer) o.classList.add('incorrect');
        });
        if (checked) {
            if (parseInt(checked.value) === q.answer) correct++;
        } else {
            unanswered = true;
        }
    });
    var result = document.getElementById('quiz-result');
    var prog = getQuizProgress(lessonId);
    if (correct === quiz.length && !unanswered) {
        setQuizProgress(lessonId, { completed: true, attempts: prog.attempts + 1 });
        renderQuiz(lesson);
        renderSidebar();
        if (unlockAchievement('quiz-first')) showToast('quiz-first');
    } else {
        setQuizProgress(lessonId, { attempts: prog.attempts + 1 });
        result.className = 'quiz-result fail';
        result.innerHTML = unanswered
            ? 'Answer every question, then check again.'
            : correct + ' of ' + quiz.length + ' correct. Review the highlighted answers and try again.';
    }
}

async function importCodeMirror() {
    var r = await Promise.all([
        import('https://esm.sh/codemirror@6.65.7'),
        import('https://esm.sh/@codemirror/view@6.35.0'),
        import('https://esm.sh/@codemirror/lang-cpp@6.0.2'),
        import('https://esm.sh/@codemirror/state@6.4.1')
    ]);
    return { basicSetup: r[0].basicSetup, EditorView: r[1].EditorView, keymap: r[1].keymap, cpp: r[2].cpp, EditorState: r[3].EditorState };
}

function makeEditor(CM, container, code) {
    var theme = CM.EditorView.theme({
        '&': { color: 'var(--text-primary)', backgroundColor: 'var(--bg-dark)' },
        '.cm-content': { caretColor: 'var(--green-bright)', padding: '8px 0' },
        '.cm-cursor,.cm-dropCursor': { borderLeftColor: 'var(--green-bright)', borderLeftWidth: '2px' },
        '&.cm-focused .cm-selectionBackground,.cm-selectionBackground,.cm-content ::selection': { backgroundColor: 'var(--selection) !important' },
        '.cm-gutters': { backgroundColor: 'var(--bg-input)', color: 'var(--gutter-fg)', borderRight: '1px solid var(--border-subtle)' },
        '.cm-activeLineGutter': { backgroundColor: 'var(--active-line-gutter-bg)', color: 'var(--green-bright)' },
        '.cm-activeLine': { backgroundColor: 'var(--active-line-bg)' },
        '&.cm-focused .cm-matchingBracket,&.cm-focused .cm-nonmatchingBracket': { backgroundColor: 'var(--selection)', outline: '1px solid var(--border-focus)' }
    }, { dark: true });
    var hl = CM.EditorView.style({
        '&dark .cm-keyword': { color: 'var(--syntax-keyword)' },
        '&dark .cm-string': { color: 'var(--syntax-string)' },
        '&dark .cm-number': { color: 'var(--syntax-number)' },
        '&dark .cm-comment': { color: 'var(--syntax-comment)', fontStyle: 'italic' },
        '&dark .cm-type': { color: 'var(--syntax-type)' },
        '&dark .cm-operator': { color: 'var(--syntax-operator)' },
        '&dark .cm-variableName': { color: 'var(--syntax-variable)' },
        '&dark .cm-function': { color: 'var(--syntax-function)' },
        '&dark .cm-namespace': { color: 'var(--syntax-namespace)' },
        '&dark .cm-atom': { color: 'var(--syntax-atom)' },
        '&dark .cm-definition': { color: 'var(--syntax-definition)' }
    });
    return new CM.EditorView({
        state: CM.EditorState.create({
            doc: code,
            extensions: [
                CM.basicSetup, CM.cpp(), theme, hl, CM.EditorView.lineWrapping,
                CM.keymap.of([
                    { key: 'Tab', run: function (v) { v.dispatch(v.state.update(v.state.replaceSelection('    '))); return true; } },
                    { key: 'Shift-Tab', run: function (v) { var l = v.state.doc.lineAt(v.state.selection.main.head); var r = l.text.match(/^ {1,4}/); if (r) v.dispatch(v.state.update({ changes: { from: l.from, to: l.from + r[0].length, insert: '' } })); return true; } }
                ])
            ]
        }),
        parent: container
    });
}

function makeFallback(container, code, tid) {
    var ta = document.createElement('textarea');
    ta.className = 'fallback-editor';
    ta.value = code;
    ta.spellcheck = false;
    ta.autocapitalize = 'off';
    ta.autocomplete = 'off';
    container.appendChild(ta);
    state.editors[tid] = { _fb: true, _ta: ta };
    ta.addEventListener('input', function () { setTaskProgress(tid, { code: ta.value }); });
    ta.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            var s = ta.selectionStart, end = ta.selectionEnd;
            ta.value = ta.value.substring(0, s) + '    ' + ta.value.substring(end);
            ta.selectionStart = ta.selectionEnd = s + 4;
            ta.dispatchEvent(new Event('input'));
        }
    });
    ta.addEventListener('click', upFC);
    ta.addEventListener('keyup', upFC);
    function upFC() {
        var v = ta.value.substring(0, ta.selectionStart).split('\n');
        var el = document.querySelector('[data-cursor="' + tid + '"]');
        if (el) el.textContent = 'Ln ' + v.length + ', Col ' + (v[v.length - 1].length + 1);
    }
}

function getCode(tid) {
    var e = state.editors[tid];
    if (!e) return '';
    return e._fb ? e._ta.value : e.state.doc.toString();
}

function runTask(tid) {
    var lesson = state.currentLesson;
    if (!lesson) return;
    var task = lesson.tasks.find(function (t) { return t.id === tid; });
    if (!task) return;
    var code = getCode(tid);
    var term = document.querySelector('[data-terminal="' + tid + '"]');
    var btn = document.querySelector('[data-run="' + tid + '"]');
    var orig = btn.innerHTML;
    btn.innerHTML = '<span style="animation:pulse 0.8s infinite">Running...</span>';
    btn.disabled = true;
    setTimeout(function () {
        var res = validateCode(task, code);
        if (res.passed) {
            var prev = getTaskProgress(tid);
            var wasDone = prev.completed;
            setTaskProgress(tid, { completed: true, attempts: prev.attempts + 1 });

            // Try to extract actual output from the user's code
            var actualOutput = extractOutputFromCode(code);
            var displayOutput = '';

            if (actualOutput && actualOutput.trim().length > 0) {
                // Check if the output is mostly unresolved variables
                var unresolved = (actualOutput.match(/<\w+>/g) || []).length;
                var totalChars = actualOutput.replace(/<\w+>/g, '').trim().length;
                if (totalChars > 0 || unresolved === 0) {
                    // We have some real content — show it
                    displayOutput = esc(actualOutput);
                } else {
                    // All variables, no strings — fall back to example
                    displayOutput = esc(getSimulatedOutput(task));
                }
            } else {
                displayOutput = esc(getSimulatedOutput(task));
            }

            term.innerHTML = '<span class="terminal-success">&#10003; All checks passed!</span>\n<span class="terminal-prompt">&gt;</span> ' + displayOutput;

            var w = document.querySelector('.task-window[data-task-id="' + tid + '"]');
            if (w) w.classList.add('completed');
            updateProgress();
            if (!wasDone) onDone(tid, prev.attempts + 1);
        } else {
            setTaskProgress(tid, { attempts: getTaskProgress(tid).attempts + 1 });
            var errs = res.errors.map(function (e) { return '<span class="terminal-error">&#10007; ' + esc(e) + '</span>'; });
            term.innerHTML = '<span class="terminal-error">' + res.errors.length + ' check(s) failed:</span>\n' + errs.join('\n');
            setStreak(0);
        }
        btn.innerHTML = orig;
        btn.disabled = false;
    }, 200);
}

function onDone(tid, attempts) {
    var lesson = state.currentLesson;
    if (unlockAchievement('first-steps')) showToast('first-steps');
    var ns = getStreak() + 1;
    setStreak(ns);
    if (ns >= 3 && unlockAchievement('streak-3')) showToast('streak-3');
    if (ns >= 5 && unlockAchievement('streak-5')) showToast('streak-5');
    if (ns >= 10 && unlockAchievement('streak-10')) showToast('streak-10');
    if (lesson) {
        var all = lesson.tasks.every(function (t) { return getTaskProgress(t.id).completed; });
        if (all) {
            if (unlockAchievement('lesson-complete')) showToast('lesson-complete');
            if (state.lessonStartTime && Date.now() - state.lessonStartTime < 600000 && unlockAchievement('speed-1')) showToast('speed-1');
        }
    }
    if (LESSONS.every(function (l) { return l.tasks.every(function (t) { return getTaskProgress(t.id).completed; }); }) && unlockAchievement('all-lessons')) showToast('all-lessons');
    renderSidebar();
    renderQuiz(state.currentLesson);
}

function updateProgress() {
    var l = state.currentLesson;
    if (!l) return;
    var d = l.tasks.filter(function (t) { return getTaskProgress(t.id).completed; }).length;
    var t = l.tasks.length;
    var f = document.querySelector('.progress-bar-fill');
    var p = document.querySelector('.progress-text');
    if (f) f.style.width = (t > 0 ? d / t * 100 : 0) + '%';
    if (p) p.textContent = d + '/' + t + ' tasks completed';
}

function showHint(tid) {
    var task = state.currentLesson.tasks.find(function (t) { return t.id === tid; });
    if (!task || !task.hints || task.hints.length === 0) return;
    if (!state.hintsShown[tid]) state.hintsShown[tid] = 0;
    var idx = state.hintsShown[tid];
    if (idx >= task.hints.length) return;
    var box = document.querySelector('[data-hint-box="' + tid + '"]');
    if (!box) return;
    var h = '';
    for (var i = 0; i <= idx; i++) h += '<strong>Hint ' + (i + 1) + ':</strong> ' + esc(task.hints[i]) + '\n';
    box.innerHTML = h;
    box.classList.add('visible');
    state.hintsShown[tid] = idx + 1;
}

function toggleFS(tid) {
    var w = document.querySelector('.task-window[data-task-id="' + tid + '"]');
    if (!w) return;
    document.querySelectorAll('.task-window.fullscreen').forEach(function (e) { e.classList.remove('fullscreen'); });
    if (state.fullscreenTaskId === tid) {
        state.fullscreenTaskId = null;
    } else {
        w.classList.add('fullscreen');
        state.fullscreenTaskId = tid;
        setTimeout(function () { var ed = state.editors[tid]; if (ed && ed.focus) ed.focus(); }, 100);
    }
}

async function initSandbox() {
    state.currentView = 'sandbox';
    document.getElementById('lesson-view').hidden = true;
    document.getElementById('sandbox-view').hidden = false;
    var target = document.getElementById('sandbox-editor');
    target.innerHTML = '';
    if (state.sandboxEditor) { if (state.sandboxEditor.focus) state.sandboxEditor.focus(); return; }
    var saved = localStorage.getItem('cpp-course-sandbox-code') || '#include <iostream>\n\nint main() {\n    \n    return 0;\n}';
    var CM = null;
    try { CM = await importCodeMirror(); } catch (e) {}
    if (CM) {
        try {
            state.sandboxEditor = makeEditor(CM, target, saved);
            state.sandboxEditor.addEventListener('update', function () {
                localStorage.setItem('cpp-course-sandbox-code', state.sandboxEditor.state.doc.toString());
            });
            state.sandboxEditor.addEventListener('cursorActivity', function () {
                var pos = state.sandboxEditor.state.selection.main.head;
                var ln = state.sandboxEditor.state.doc.lineAt(pos);
                document.getElementById('sandbox-cursor-pos').textContent = 'Ln ' + ln.number + ', Col ' + (pos - ln.from + 1);
            });
        } catch (e) { makeSandboxFB(target, saved); }
    } else { makeSandboxFB(target, saved); }
}

function makeSandboxFB(container, code) {
    var ta = document.createElement('textarea');
    ta.className = 'fallback-editor';
    ta.value = code;
    ta.spellcheck = false;
    container.appendChild(ta);
    state.sandboxEditor = { _fb: true, _ta: ta };
    ta.addEventListener('input', function () { localStorage.setItem('cpp-course-sandbox-code', ta.value); });
}

async function runSandboxCode() {
    var term = document.getElementById('sandbox-terminal');
    var btn = document.getElementById('sandbox-run-btn');
    var badge = document.getElementById('sandbox-mode-badge');
    var code = state.sandboxEditor._fb ? state.sandboxEditor._ta.value : state.sandboxEditor.state.doc.toString();
    btn.innerHTML = '<span style="animation:pulse 0.8s infinite">Compiling...</span>';
    btn.disabled = true;
    term.innerHTML = '<span class="terminal-info">Compiling and running...</span>';
    try {
        var r = await runSandbox(code);
        badge.hidden = !r.offline;
        term.innerHTML = '<span class="terminal-prompt">&gt;</span> ' + esc(r.output);
    } catch (e) {
        badge.hidden = false;
        term.innerHTML = '<span class="terminal-error">Error: ' + esc(e.message) + '</span>';
    }
    btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6V2z"/></svg> Run';
    btn.disabled = false;
}

function clearTerm() {
    document.getElementById('sandbox-terminal').innerHTML = '<span class="terminal-prompt">&gt;</span> <span class="terminal-info">Cleared.</span>';
}

function openSettings() {
    var s = getSettings();
    document.getElementById('theme-select').value = getTheme();
    document.getElementById('jd-client-id').value = s.jdoodleClientId || '';
    document.getElementById('jd-client-secret').value = s.jdoodleClientSecret || '';
    document.getElementById('settings-modal').hidden = false;
}
function closeSettings() { document.getElementById('settings-modal').hidden = true; }
function saveSett() {
    saveSettings({
        theme: getTheme(),
        jdoodleClientId: document.getElementById('jd-client-id').value.trim(),
        jdoodleClientSecret: document.getElementById('jd-client-secret').value.trim()
    });
    closeSettings();
}

var confirmCb = null;
function showConfirm(title, msg, cb) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = msg;
    document.getElementById('confirm-modal').hidden = false;
    confirmCb = cb;
}
function closeConfirm() { document.getElementById('confirm-modal').hidden = true; confirmCb = null; }

function showToast(id) {
    var a = ACHIEVEMENTS.find(function (x) { return x.id === id; });
    if (!a) return;
    var c = document.getElementById('achievement-container');
    var t = document.createElement('div');
    t.className = 'achievement-toast';
    t.innerHTML = '<div class="ach-label">Achievement Unlocked</div><div class="ach-name">' + esc(a.name) + '</div><div class="ach-desc">' + esc(a.desc) + '</div>';
    c.appendChild(t);
    setTimeout(function () { t.classList.add('leaving'); setTimeout(function () { t.remove(); }, 300); }, 4000);
}

function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

function setupEvents() {
    document.getElementById('sidebar-toggle').addEventListener('click', function () {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });
    document.getElementById('sandbox-btn').addEventListener('click', initSandbox);
    document.getElementById('settings-btn').addEventListener('click', openSettings);
    document.getElementById('settings-close').addEventListener('click', closeSettings);
    document.getElementById('save-settings-btn').addEventListener('click', saveSett);
    document.getElementById('theme-select').addEventListener('change', function (e) { setTheme(e.target.value); });
    document.getElementById('reset-btn').addEventListener('click', function () {
        showConfirm('Reset All Progress?', 'This will delete all completed tasks, achievements, and streaks.', function () {
            localStorage.removeItem('cpp-course-progress');
            localStorage.removeItem('cpp-course-sandbox-code');
            setStreak(0);
            renderSidebar();
            if (state.currentLesson) loadLesson(state.currentLesson.id);
        });
    });
    document.getElementById('confirm-ok').addEventListener('click', function () { if (confirmCb) confirmCb(); closeConfirm(); });
    document.getElementById('confirm-cancel').addEventListener('click', closeConfirm);
    document.getElementById('settings-modal').addEventListener('click', function (e) { if (e.target === e.currentTarget) closeSettings(); });
    document.getElementById('confirm-modal').addEventListener('click', function (e) { if (e.target === e.currentTarget) closeConfirm(); });
    document.getElementById('sandbox-run-btn').addEventListener('click', runSandboxCode);
    document.getElementById('sandbox-clear-btn').addEventListener('click', clearTerm);

    document.getElementById('tasks-section').addEventListener('click', function (e) {
        var rb = e.target.closest('[data-run]');
        if (rb) { runTask(rb.dataset.run); return; }
        var hb = e.target.closest('[data-hint]');
        if (hb) { showHint(hb.dataset.hint); return; }
    });

    document.getElementById('quiz-section').addEventListener('click', function (e) {
        var sb = e.target.closest('[data-quiz-submit]');
        if (sb) submitQuiz(state.currentLesson.id);
    });

    document.addEventListener('keydown', function (e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'f' || e.key === 'F') {
            if (state.currentView === 'lesson') {
                var fw = document.activeElement && document.activeElement.closest && document.activeElement.closest('.task-window');
                if (fw && fw.dataset.taskId) { e.preventDefault(); toggleFS(fw.dataset.taskId); }
            }
        }
        if (e.key === 'Escape') {
            if (state.fullscreenTaskId) toggleFS(state.fullscreenTaskId);
            if (!document.getElementById('settings-modal').hidden) closeSettings();
            if (!document.getElementById('confirm-modal').hidden) closeConfirm();
        }
    });
}