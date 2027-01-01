---
title: controlled
nav:
  title: Demo
  path: /demo
---

<code src="../examples/controlled.tsx"></code>

## Keep the first visible result when changing page size

Start on page 7 with 10 results per page. The visible range is 61–70. Change the size to 25. Page 3 now contains results 51–75, so result 61 stays visible.

Use the third argument of `onChange` to update both controlled props together. On size changes, `info.recommendPage` contains the page that includes the previous first result. For ordinary navigation, fall back to `page`. Each size change uses the range visible immediately before that change.

<code src="../examples/controlledSize.tsx"></code>
