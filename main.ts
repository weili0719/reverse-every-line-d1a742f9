import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input').join('').replace('in', 'out'), [...readFileSync('/input/' + readdirSync('/input'), 'utf8').replace(/[^\n]$/, '$&\n')].reverse().join('').split('\n').reverse().join('\n'));
