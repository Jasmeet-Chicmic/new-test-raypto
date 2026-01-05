const scanner = require('sonarqube-scanner');

scanner(
  {
    serverUrl: 'http://localhost:9000',
    token: 'sqp_60b21f3c68afa904809685fb8b25817c03ee23f3',
    options: {
      'sonar.projectKey': 'raypto',
      'sonar.sources': 'src',
    },
  },
  () => process.exit()
);
