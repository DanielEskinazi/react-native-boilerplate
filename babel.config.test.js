module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      // Don't include reanimated plugin for tests
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@': './src',
            '@/components': './src/components',
            '@/hooks': './src/hooks',
            '@/stores': './src/stores',
            '@/services': './src/services',
            '@/utils': './src/utils',
            '@/constants': './src/constants',
            '@/types': './src/types',
          },
        },
      ],
    ],
  };
};