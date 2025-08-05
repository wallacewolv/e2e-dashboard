// playwright-server.js
import { exec } from 'child_process';
import cors from 'cors';
import express from 'express';

const app = express();
app.use(cors());

app.get('/run/:scenario', (req, res) => {
  const { scenario } = req.params;
  const command = `npx playwright test e2e/${scenario} --reporter=json`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      return res.json({ success: false, error: stderr });
    }
    try {
      const jsonOutput = JSON.parse(stdout);
      res.json({ success: true, output: jsonOutput });
    } catch {
      res.json({ success: false, output: stdout });
    }
  });
});

app.get('/open-ui', (req, res) => {
  exec(`npx playwright test --ui`, (error, stdout, stderr) => {
    if (error) return res.json({ success: false, error: stderr });
    res.json({ success: true, output: stdout });
  });
});

app.listen(3001, () => console.log('✅ Playwright API rodando na porta 3001'));
