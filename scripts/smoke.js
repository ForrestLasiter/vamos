'use strict';
// Runs the hidden smoke test at low CPU priority.
const { spawn } = require('child_process'); const os = require('os');
const electron = require('electron');
const p = spawn(electron, ['.'], { cwd: require('path').join(__dirname, '..'), env: { ...process.env, VAMOS_SMOKE: '1' }, stdio: 'inherit' });
try { os.setPriority(p.pid, os.constants.priority.PRIORITY_LOW); } catch {}
p.on('exit', (c) => process.exit(c));
