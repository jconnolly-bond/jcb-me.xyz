import type { MDXComponents } from "mdx/types";

const components = {} satisfies MDXComponents;
export const useMDXComponents = (): MDXComponents => components;