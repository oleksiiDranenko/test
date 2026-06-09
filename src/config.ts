export const config = {
  debug: true,
  port: process.env.PORT || 3000,
  jwtSecret: "supersecret",
  dbUri: "mongodb://localhost:27017/testdb",
};
