import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import * as admin from 'firebase-admin';

export const ROLES_KEY = 'roles';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'] as string | undefined;
    const roleHeader = (request.headers['x-current-role'] as string | undefined) || request.cookies?.['current-role'];
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;

    if (!token) {
      throw new UnauthorizedException('Missing Firebase ID token');
    }
    if (!roleHeader) {
      throw new UnauthorizedException('Missing current role');
    }

    try {
      const decoded = await admin.auth().verifyIdToken(token);
      // roles expected as custom claims array, e.g., roles: ['admin','user']
      const roles: string[] = (decoded as any)?.roles || [];
      if (!roles.includes(roleHeader)) {
        throw new UnauthorizedException('Role not assigned to user');
      }
      const disabledRoles: string[] = (decoded as any)?.disabledRoles || [];
      if (disabledRoles.includes(roleHeader)) {
        throw new UnauthorizedException('Role is disabled for this user');
      }
      request.user = { uid: decoded.uid, roles, disabledRoles, currentRole: roleHeader };

      const allowedRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
        context.getHandler(),
        context.getClass(),
      ]);
      if (allowedRoles && !allowedRoles.includes(roleHeader)) {
        throw new UnauthorizedException('Role not permitted for this route');
      }
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid Firebase ID token');
    }
  }
}


