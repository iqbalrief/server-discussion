import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { SequelizeModule } from '@nestjs/sequelize';
import { JwtModule } from '@nestjs/jwt';

@Module({
   imports: [
      SequelizeModule.forFeature([User]), // ⬅️ INI KUNCI
    
     JwtModule.register({           // 🔹 HARUS ADA
      secret: 'SECRET_KEY',        // sama dengan JwtStrategy
      signOptions: { expiresIn: '1h' },
    }),
  ],
    
  
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
