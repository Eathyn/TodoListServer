import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // 获取 token 的方式：从请求头的 Authorization: Bearer ... 里面拿
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      // 密钥：必须和 AuthModule 里签发 Token 时的密钥完全一致
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  // 验证通过后，Payload (Token 里的数据) 会传到这里
  async validate(payload: any) {
    // 返回的对象会被自动挂载到 req.user 上
    return { userId: payload.sub, email: payload.email };
  }
}
