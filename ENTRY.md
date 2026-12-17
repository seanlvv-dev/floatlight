# Floatlight
**Dev Winter of Creativity | Creative technology • computational craft**

**One sentence:** Draw a woven motif and see exactly which crossings to change before the yarn goes on the frame.

### Why this project
On graph paper, a wide solid shape is easy to draw. In a real swatch it can leave a long strand hanging loose on the back. A student might see that only after weaving the piece. A beginner with a needle or pickup stick needs a way to inspect the hidden face without learning a large loom package.

### What it does
Floatlight draws two threads at every crossing and marks exposed runs on both axes, on either face. Change a strand limit, inspect the proposed bindings as rings, then decide whether to use them. The original is never silently replaced. Export the visible draft as a printable SVG or a row guide that groups crossings in fives so the reader can keep their place. The editor runs as two offline files.

### How it was built
Canvas renders yarn with simple line and shading primitives. JavaScript turns each design into a binary matrix. Temporary checkerboard guard rails provide a valid starting weave. A rollback search restores original cells where possible. The best valid candidate is rescanned and remains editable. The algorithm is described and justified in README.md.

### What makes the approach useful
A warning alone leaves the beginner with a puzzle. A fully automatic fix can destroy the drawing. This tool exposes that trade-off: on the sample star, the four-thread limit catches eight long runs and the suggested version changes 16 out of 400 cells, leaving no flagged runs. Someone drawing a larger solid shape can see why its texture changes more. Those counts describe a digital draft, not physical durability.

### Evidence and next experiment
Checks passed on 228 generated and preset drafts, with browser tests of edits, downloads, undo and narrow screens. Next: test paired swatches with craft learners, measure which fixes they reject, and account for repeated tiles across the edges. Neither physical validation nor user testing has yet taken place.

### Attribution for the entrant
An internal Dot AI agent generated the algorithm, implementation, tests, synthetic designs, explanatory copy and captioned walkthrough in response to a project brief. No third-party craft images, datasets or generative API calls are used in the app. Before submission, the entrant should independently reproduce the results, make and document a substantive personal contribution, and replace this note with an accurate disclosure of both roles. Do not claim the generated work was written manually.
