export default {
  "*": [
    "prettier --write --ignore-unknown",

    // Gate. Ignores the staged file list; always runs whole-graph.
    () => "pnpm turbo run lint check-types test",
  ],
};
