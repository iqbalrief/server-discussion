import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto, ReplyPostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { JwtAuthGuard } from 'src/common/jwt-auth';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
    @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreatePostDto) {
    return this.postsService.create(dto);
  }

@Post('reply')
@UseGuards(JwtAuthGuard)
replyToPost(@Body() dto: ReplyPostDto, @Req() req: any) {
  const userId = req.user.id; // ambil dari token
  return this.postsService.replyToPost(dto, userId); // ✅ 2 argumen
}

  @Get()
  findAll() {
    return this.postsService.findAll();
  }
}
