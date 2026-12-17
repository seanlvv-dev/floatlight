# Floatlight • an offline interlacement editor

Unzip, keep **index.html** beside **thread.js**, and double-click **index.html** in a current browser. No server, extension, network calls or package installation. Publish just those two files to a static host if you decide to enter. **Floatlight.mp4** is a 60-second captioned capture of the real editor. **Floatlight.png** shows the initial state.

## A test you can see

1. Star at limit 4 contains 8 overlong runs. Preview the 16 suggested binding changes. The draft itself stays unchanged.
2. Switch to limit 3, compare the rings, return to 4 and accept. The original count drops to zero. Undo restores the original, including all eight runs.
3. Draw with a mouse or drag a finger. With keyboard focus on the cloth, use arrows and Space. Read the crossing type at the bottom. Preview is intentionally read-only.
4. Change colourway, export the preview as an SVG, then get the row guide. Both exports use the displayed draft, not the other tab. Files are saved locally; the drawing does not persist when you leave.

## Why the repair works

A bit means warp up (1) or weft up (0). A run of either bit along a row or column longer than k is a potential float, including on the reverse face. The planner puts down paired guard rows and columns at period p, the largest even number not greater than k+1. At those locations it temporarily forces checkerboard parity. Every p consecutive positions contain the paired guards. Their values differ even when they occur at opposite ends of that interval, since p is even. Thus the maximum unbroken run is p–1, at most k.

It then restores the artist's original crossings, one at a time, whenever doing so keeps both axes valid. Only runs containing a just-restored cell can become invalid. The planner tries different offsets, parity and rollback directions, keeping the best of those valid drafts. The final matrix goes through an independent exhaustive run scanner. This is a constructive upper bound, not an exact minimum edit solver. Because the algorithm can also alter short runs, compare the highlighted cells before using it.

This is a finite 20 × 20 pickup draft, not a repeat-aware loom control system. The model does not simulate yarn thickness, tension, edge stability, or shaft assignments. No fabric was physically tested. Weave a small sample before relying on it.

## Reproducibility

Run **node check.cjs** for the dependency-free engine test (228 generated and fixed cases, independent regular-expression oracle, idempotence, input integrity, edge cases). Browser QA is optional: in a separate Python environment, install Pillow, Playwright and Chromium for Playwright; run **python browser_check.py**. The optional **--demo** argument requires FFmpeg and DejaVu Sans and rebuilds the silent demo. Test output is in **tests.txt**. No vendor assets or borrowed patterns; AI-assisted development is disclosed in ENTRY.md.
