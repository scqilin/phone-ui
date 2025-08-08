import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import css from 'rollup-plugin-import-css';

export default {
  input: 'src/phone-ui.ts',
  output: [
    {
      file: 'dist/phone-ui.umd.js',
      format: 'umd',
      name: 'PhoneUI',
      exports: 'named',
      sourcemap: true
    },
    {
      file: 'dist/phone-ui.esm.js',
      format: 'esm',
      sourcemap: true
    }
  ],
  plugins: [
    css(),
    typescript({ tsconfig: './tsconfig.json' }),
    terser()
  ]
};
