// Next compiles the site's JSX itself; under tsx (node --test) components use the
// classic JSX runtime, which needs React in scope. Import this before any component.
import * as React from "react";

(globalThis as { React?: typeof React }).React = React;
