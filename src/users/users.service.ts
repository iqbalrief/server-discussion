import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class UsersService {
   constructor(private readonly jwtService: JwtService) {}
  async create(createUserDto: CreateUserDto) {
    const exist = await User.findOne({ where: { username: createUserDto.username } });
    if (exist) throw new BadRequestException('Username already exists');

    const hash = await bcrypt.hash(createUserDto.password, 10);
    const user = await User.create({ username: createUserDto.username, passwordHash: hash });
    return { id: user.id, username: user.username };

  }

  async login(createUserDto: CreateUserDto) {
    const user = await User.findOne({ where: { username: createUserDto.username } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(createUserDto.password, user.passwordHash);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: user.id };
    return { access_token: this.jwtService.sign(payload) };
  }

   async uploadAvatar(userId: number, avatarPath: string) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found');
    user.avatar = avatarPath;
    user.save();
      return { avatar: avatarPath };
  }
}
