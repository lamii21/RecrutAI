/** @type {import('jest').Config} */
const config = {
  verbose: true,
  projects: [
    '<rootDir>/apps/auth-service',
    '<rootDir>/apps/user-service',
    '<rootDir>/apps/jobs-service',
    '<rootDir>/apps/interview-service'
  ],
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  coverageDirectory: '<rootDir>/coverage',
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};

module.exports = config;
