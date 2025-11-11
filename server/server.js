
import express from 'express';
import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';
const app = express();
app.use(express.json());
app.use('/assets', express.static(path.join('..','assets')));

app.get('/api/ai_greeting', (req,res)=>{
  res.json({prompt: "Hello — welcome to MissionLauncher. Would you like me to guide you through the setup now?", default_yes:true});
});

app.post('/api/openai', async (req,res)=>{
  const key = process.env.OPENAI_API_KEY || req.headers['x-openai-key'];
  if(!key) return res.status(400).json({error:'Missing OPENAI_API_KEY'});
  try{
    const payload = req.body;
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{ 'Authorization': `Bearer ${key}`, 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });
    const j = await r.json();
    res.json(j);
  }catch(e){ res.status(500).json({error: e.message}); }
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log('MissionLauncher mobile proxy listening on', port));
