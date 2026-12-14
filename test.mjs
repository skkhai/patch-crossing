import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const analyze = vm.runInNewContext(script.split('const fields =')[0] + '\nanalyze')
const cases = [
  [
    [
      "--- a/cart.ts\n+++ b/cart.ts\n@@ -12,4 +12,5 @@",
      "--- a/cart.ts\n+++ b/cart.ts\n@@ -14,2 +14,1 @@"
    ],
    "1 overlapping hunk pairs\ncart.ts L14–15"
  ],
  [
    [
      "--- a/x\n@@ -1 +1 @@",
      "--- a/y\n@@ -1 +1 @@"
    ],
    "0 overlapping"
  ],
  [
    [
      "",
      ""
    ],
    "throws:No comparable"
  ],
  [
    [
      "--- a/x\n@@ -1,0 +2 @@",
      "--- a/x\n@@ -2 +2 @@"
    ],
    "x L2–2"
  ]
]
for (const [inputs, expected] of cases) {
  test(expected.slice(0, 55), () => {
    if (expected.startsWith('throws:')) {
      assert.throws(() => analyze(...inputs), new RegExp(expected.slice(7)))
    } else {
      assert.ok(analyze(...inputs).includes(expected))
    }
  })
}
