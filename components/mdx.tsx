import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { GuideInfo } from '@/components/guide-info';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    GuideInfo,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
