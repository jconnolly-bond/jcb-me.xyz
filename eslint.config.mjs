import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import stylistic from '@stylistic/eslint-plugin';

const myConfig = [{
  rules: {
    'prefer-const': 'warn',
    'func-style': 'warn',
    'prefer-arrow-callback': 'warn',
    '@stylistic/semi': 'error',
    '@stylistic/indent': ['warn', 2],
    '@stylistic/quotes': ['warn', 'double'],
    '@stylistic/arrow-spacing': 'warn',
    '@stylistic/block-spacing': 'warn',
    '@stylistic/brace-style': 'warn',
    '@stylistic/comma-dangle': ['warn', 'always-multiline'],
    '@stylistic/comma-spacing': 'warn',
    '@stylistic/comma-style': 'warn',
    '@stylistic/computed-property-spacing': 'warn',
    '@stylistic/dot-location': ['warn', 'property'],
    '@stylistic/jsx-closing-bracket-location': 'warn',
    '@stylistic/jsx-closing-tag-location': 'warn',
    '@stylistic/jsx-curly-spacing': 'warn', 
    '@stylistic/jsx-equals-spacing': 'warn', 
    '@stylistic/jsx-indent-props': ['warn', 2],
    '@stylistic/jsx-quotes': 'warn', 
    '@stylistic/jsx-tag-spacing': 'warn',
    '@stylistic/jsx-wrap-multilines': 'warn', 
    '@stylistic/key-spacing': 'warn', 
    '@stylistic/keyword-spacing': 'warn', 
    '@stylistic/list-style': 'warn',  
    '@stylistic/no-extra-parens': ['warn', 'functions'],  
    '@stylistic/no-mixed-operators': 'error',  
    '@stylistic/no-multi-spaces': 'warn',  
    '@stylistic/no-multiple-empty-lines': 'warn',  
    '@stylistic/no-tabs': 'warn',  
    '@stylistic/no-trailing-spaces': 'warn', 
    '@stylistic/no-whitespace-before-property': 'warn', 
    '@stylistic/operator-linebreak': 'warn', 
    '@stylistic/rest-spread-spacing': 'warn', 
    '@stylistic/semi-spacing': 'warn', 
    '@stylistic/space-before-blocks': 'warn', 
    '@stylistic/space-in-parens': 'warn', 
    '@stylistic/spaced-comment': 'warn', 
    '@stylistic/template-curly-spacing': 'warn', 
    '@stylistic/template-tag-spacing': 'warn', 
    '@stylistic/type-annotation-spacing': 'warn', 
    '@stylistic/type-generic-spacing': 'warn', 
    '@stylistic/type-named-tuple-spacing': 'warn',  
    '@stylistic/yield-star-spacing': 'warn',
  },
}];

const eslintConfig = defineConfig([
  { 
    plugins: { '@stylistic': stylistic } 
  },
  ...nextVitals,
  ...nextTs,
  ...myConfig,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Nextjs generated files 
    'types/**'
  ]),
]);

export default eslintConfig;
