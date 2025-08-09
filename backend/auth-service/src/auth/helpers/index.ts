import * as admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';
import { sendLoopsEmail } from './email';

export async function setUserRolesClaim(uid: string, roles: string[]) {
  const user = await admin.auth().getUser(uid).catch(() => null);
  if (!user) return;
  const currentClaims = (user.customClaims || {}) as any;
  await admin.auth().setCustomUserClaims(uid, { ...currentClaims, roles });
}

export async function sendVerificationEmail(config: ConfigService, email: string) {
  const link = await admin.auth().generateEmailVerificationLink(email);
  const eventName = config.get<string>('loops.eventName')!;
  await sendLoopsEmail(config, email, eventName, { verificationLink: link });
}



