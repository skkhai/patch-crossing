# Patch Crossing

Find overlapping edits in two Claude Code and Codex diffs before merging parallel work.

**Claude Code × Codex** · Offline · No dependencies · MIT

## Try it in a minute

Download [index.html](index.html) using GitHub’s **Download raw file** button and open the saved file in a modern browser. The example runs immediately. Replace the sample inputs, click **Analyze**, then use **Copy report** to bring the result back to your coding agent.

Run git diff --unified=0 BASE in each checkout using the same base commit. Compares old-side hunk ranges. Insertions touch the line after their anchor. Context can inflate overlaps. Binary changes, quoted paths, pure renames and file additions need manual review.

## Worked example

**Claude Code patch**

```text
--- a/cart.ts
+++ b/cart.ts
@@ -12,4 +12,5 @@
```

**Codex patch**

```text
--- a/cart.ts
+++ b/cart.ts
@@ -14,2 +14,1 @@
```

**Report**

```text
1 overlapping hunk pairs
cart.ts L14–15
```

## Privacy and development

All analysis runs in the tab. The page makes no network requests and uses no persistent storage. Review reports before sharing them because they can contain input data. Closing or reloading may discard your edits.

Run `node --test test.mjs` with Node.js 20+ to exercise the analysis function directly from the HTML. To contribute a regression case, add a small synthetic input and expected output fragment to the cases array.

Independent community project. No affiliation with Anthropic or OpenAI.
