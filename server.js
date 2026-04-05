const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args));

const app = express();
const PORT = process.env.PORT || 3000;
const TOKEN = process.env.AGENDOR_TOKEN || '5fb7a053-c92d-49cb-b6de-cb9c800b7049';

app.use(cors());
app.use(express.json());

app.get('/api/*', async (req, res) => {
  try {
    const path = req.params[0];
    const query = new URLSearchParams(req.query).toString();
    const url = `https://api.agendor.com.br/v3/${path}${query ? '?' + query : ''}`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Token ${TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`Proxy rodando na porta ${PORT}`));
