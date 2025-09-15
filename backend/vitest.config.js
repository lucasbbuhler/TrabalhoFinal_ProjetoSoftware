export default {
  test: {
    environment: "node",
    include: ["tests/**/*.{test,spec}.js"],
    setupFiles: ["tests/setup-env.js"],
    coverage: {
      provider: "v8",
      reportsDirectory: "./coverage",
      include: ['src/**/*.js'],
      exclude: [
        'src/server.js',                  
        'src/repositories/IBookRepository.js'
      ],
    },
  },
};
