module.exports = {
  retries: [{ count: 1, condition: /transient setup error/ }],
};
