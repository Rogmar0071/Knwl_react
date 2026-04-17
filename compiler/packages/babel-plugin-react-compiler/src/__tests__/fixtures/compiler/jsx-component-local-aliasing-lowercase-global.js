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
