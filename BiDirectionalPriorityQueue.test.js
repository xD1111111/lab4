const BiDirectionalPriorityQueue = require('./BiDirectionalPriorityQueue');

let passed = 0;
let failed = 0;

function assert(condition, label) {
  if (condition) {
    console.log(`  ✅  ${label}`);
    passed++;
  } else {
    console.error(`  ❌  ${label}`);
    failed++;
  }
}

function section(title) {
  console.log(`\n── ${title} ${'─'.repeat(50 - title.length)}`);
}

section('enqueue / isEmpty / size');
{
  const pq = new BiDirectionalPriorityQueue();
  assert(pq.isEmpty,        'empty on creation');
  assert(pq.size === 0,     'size 0 on creation');

  pq.enqueue('A', 3).enqueue('B', 1).enqueue('C', 5).enqueue('D', 2);
  assert(!pq.isEmpty,       'not empty after enqueue');
  assert(pq.size === 4,     'size 4 after 4 enqueues');
}

console.log(`\n${'═'.repeat(55)}`);
console.log(`  Results: ${passed} passed, ${failed} failed`);
if (failed === 0) console.log('  All tests passed! 🎉');