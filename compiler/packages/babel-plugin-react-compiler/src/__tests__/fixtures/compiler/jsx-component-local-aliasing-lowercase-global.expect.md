
## Input

```javascript
// Regression test for https://github.com/facebook/react/issues/35268
// When a component-named local alias points to a lowercase global, the
// local must not be rewritten through constant propagation — doing so
// turns `<Comp />` (component reference) into `<base />` (HTML element).

const base = 'div';

function Component() {
  const Comp = base;
  return <Comp />;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [],
};

```

## Code

```javascript
import { c as _c } from "react/compiler-runtime"; // Regression test for https://github.com/facebook/react/issues/35268
// When a component-named local alias points to a lowercase global, the
// local must not be rewritten through constant propagation — doing so
// turns `<Comp />` (component reference) into `<base />` (HTML element).

const base = "div";

function Component() {
  const $ = _c(1);
  const Comp = base;
  let t0;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t0 = <Comp />;
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [],
};

```
      
### Eval output
(kind: ok) <div></div>