import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

/* =========================
   JWT STRATEGY
   ========================= */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'SECRET_KEY', // pindahkan ke env kalau mau rapi
    });
  }

  async validate(payload: { sub: number }) {
    return { id: payload.sub };
  }
}

/* =========================
   JWT AUTH GUARD
   ========================= */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
