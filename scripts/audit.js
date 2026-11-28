'use strict';
// Full play-through audit (every level, every story, every screen) in a hidden window at low CPU priority.
// Results: out/audit.log. Takes several minutes.
const { spawn } = require('child_process'); const os = require('os');
const electron = require('electron');
const p = spawn(electron, ['.'], { cwd: require('path').join(__dirname, '..'), env: { ...process.env, VAMOS_SMOKE: '1', VAMOS_AUDIT: '1' }, stdio: 'inherit' });
try { os.setPriority(p.pid, os.constants.priority.PRIORITY_LOW); } catch {}
p.on('exit', (c) => process.exit(c));
