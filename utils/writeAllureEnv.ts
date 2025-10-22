import fs from 'fs';
import path from 'path';

async function writeAllureEnvironment() {
  const env = (process.env.ENV || 'QA').toUpperCase();

  // Mirror mapping from playwright.config.ts; keep in sync if you change URLs
  const ENV_URLS: Record<string, string> = {
    QA: 'https://rahulshettyacademy.com',
    PREPROD: 'https://preprod.example.com',
    PROD: 'https://prod.example.com',
  };

  const baseURL = ENV_URLS[env] || ENV_URLS['QA'];

  const resultsDir = path.resolve(process.cwd(), 'allure-results');
  if (!fs.existsSync(resultsDir)) fs.mkdirSync(resultsDir, { recursive: true });

  const content = `Environment=${env}\nBaseURL=${baseURL}\n`;
  fs.writeFileSync(path.join(resultsDir, 'environment.properties'), content, { encoding: 'utf8' });
}

// Run when invoked via node
if (require.main === module) {
  writeAllureEnvironment().catch((e) => {
    // eslint-disable-next-line no-console
    console.error('Failed to write Allure environment properties', e);
    process.exit(1);
  });
}

export default writeAllureEnvironment;
