import { ConfigService } from '@nestjs/config';
import fetch from 'node-fetch';

export async function sendLoopsEmail(config: ConfigService, toEmail: string, templateEvent: string, payload: any) {
  const apiKey = config.get<string>('loops.apiKey');
  if (!apiKey) throw new Error('Missing LOOPS_API_KEY');
  const res = await fetch('https://app.loops.so/api/v1/events/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      email: toEmail,
      eventName: templateEvent,
      eventProperties: payload,
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Loops API error: ${res.status} ${text}`);
  }
}


