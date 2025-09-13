// jest.config.js
module.exports = {
  // Use ts-jest preset for TypeScript
  preset: "ts-jest",

  // Test environment
  testEnvironment: "node",

  // Test file patterns - now includes .ts files
  testMatch: [
    "**/__tests__/**/*.ts",
    "**/__tests__/**/*.js",
    "**/*.test.ts",
    "**/*.test.js",
    "**/*.spec.ts",
    "**/*.spec.js",
  ],

  // Transform TypeScript files
  transform: {
    "^.+\\.ts$": "ts-jest",
    "^.+\\.js$": "babel-jest", // Keep babel-jest for JS files if you have mixed
  },

  // Module file extensions
  moduleFileExtensions: ["ts", "js", "json"],

  // Coverage settings
  collectCoverageFrom: ["src/**/*.ts", "src/**/*.js", "!src/**/*.config.ts", "!src/**/*.config.js", "!src/**/*.d.ts"],
};
