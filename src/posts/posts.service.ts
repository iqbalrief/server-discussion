import { Injectable } from '@nestjs/common';
import { CreatePostDto, ReplyPostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

import { InjectModel } from '@nestjs/sequelize';
import { Post } from './entities/post.entity'
import { User } from 'src/users/entities/user.entity';

@Injectable()

export class PostsService {
    constructor(
      @InjectModel(Post)
      private readonly postModel: typeof Post,
    ) {}
  create(dto: CreatePostDto) {
     return this.postModel.create({ ...dto });
  }

  replyToPost(dto: ReplyPostDto, userId: number) {
    return this.postModel.create({...dto,  userId });
  }
async findAll() {
   const posts = await Post.findAll({
      order: [['id', 'ASC']],
      include: [
        {
          model: User,
          attributes: ['username', 'avatar'],
        },
      ],
    });
  const map = new Map<number, any>();
  const roots: any[] = [];

  posts.forEach(p => map.set(p.id, { ...p.toJSON(), children: [] })); // pakai toJSON
  posts.forEach(p => {
    const current = map.get(p.id)!;
    if (p.parentId) {
      map.get(p.parentId)?.children.push(current);
    } else {
      roots.push(current);
    }
  });

  return roots;
}


}
