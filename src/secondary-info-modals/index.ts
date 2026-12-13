import {
  createElement,
  lazy,
  Suspense,
  type ComponentType,
} from "react";

// Every modal in this directory, loaded when it is first shown: several of
// them bring chart.js, and an eager glob would also pull in the stories
// (and Storybook with them) into every app that imports this dictionary.
const loaders = import.meta.glob<{ default?: ComponentType<any> }>([
  "./*.{tsx,jsx,js}",
  "!./index.{tsx,jsx,js}",
  "!./*.stories.{tsx,jsx,js}",
  "!./*.data.{tsx,jsx,js}",
]);

const SIMComponentDictionary: Record<string, ComponentType<any>> = {};

for (const path in loaders) {
  // Extract the filename without extension, e.g. './HelpTextDemo.tsx' -> 'HelpTextDemo'
  const match = path.match(/\.\/(.*)\.(tsx|jsx|js)$/);
  if (!match) continue;
  const LazyModal = lazy(() =>
    loaders[path]().then((module) => ({
      default: module.default ?? (() => null),
    }))
  );
  const Modal = (props: Record<string, unknown>) =>
    createElement(Suspense, { fallback: null }, createElement(LazyModal, props));
  Modal.displayName = match[1];
  // Convert to camelCase: HelpTextDemo -> helpTextDemo
  const key = match[1].charAt(0).toLowerCase() + match[1].slice(1);
  SIMComponentDictionary[key] = Modal;
}

export default SIMComponentDictionary;
