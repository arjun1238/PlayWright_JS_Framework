const fs = require('fs');
const path = require('path');

module.exports = async () => {
  const env = (process.env.ENV || 'QA').toUpperCase();

  const ENV_URLS = {
    QA: 'https://rahulshettyacademy.com',
    PREPROD: 'https://preprod.example.com',
    PROD: 'https://prod.example.com',
  };

  const baseURL = ENV_URLS[env] || ENV_URLS['QA'];

  const resultsDir = path.resolve(process.cwd(), 'allure-results');
  if (!fs.existsSync(resultsDir)) fs.mkdirSync(resultsDir, { recursive: true });

  const content = `Environment=${env}\nBaseURL=${baseURL}\n`;
  fs.writeFileSync(path.join(resultsDir, 'environment.properties'), content, { encoding: 'utf8' });
};
