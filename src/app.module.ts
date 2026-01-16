import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { JwtStrategy } from './common/jwt-auth';
// import { User } from './users/models/user.models';
import { PostsModule } from './posts/posts.module';

@Module({
  imports: [
     SequelizeModule.forRoot({
     dialect: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT), // ⬅️ 5432
  username: process.env.DB_USERNAME,
  password: String(process.env.DB_PASSWORD),
  database: process.env.DB_DATABASE,
  autoLoadModels: true,
  synchronize: true,
    }),
     UsersModule,
     PostsModule,
  
  ],
  controllers: [AppController],
  providers: [AppService, JwtStrategy],
})

export class AppModule {}
