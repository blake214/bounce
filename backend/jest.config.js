/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest', // Use ts-jest to handle TS files
  testEnvironment: 'node', // Node.js environment for API tests
  roots: ['<rootDir>/tests'], // Test folder
  moduleFileExtensions: ['ts', 'js', 'json'],
  transform: {
    '^.+\\.ts$': 'ts-jest', // Transform TypeScript with ts-jest
  },
  collectCoverage: true, // Optional: collects test coverage
  collectCoverageFrom: ['src/**/*.ts', '!src/**/*.d.ts'],
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.test.json', // Point to your test-specific TS config
    },
  },
}
