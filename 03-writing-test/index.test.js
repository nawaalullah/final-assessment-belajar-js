import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('menjumlahkan dua bilangan positif', () => {
    assert.strictEqual(sum(2, 3), 5);
});

test('menjulahkan bilangan negatif dan positif', () =>{
    assert.strictEqual(sum(-2, 3), 1);
});

test('menjumlahkan dua bilangan negatif', () =>{
    assert.strictEqual(sum(-2, -3), -5);
});