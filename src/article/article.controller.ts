import { Body, Controller, Post } from '@nestjs/common';
import { ArticleService } from './article.service';
import { User } from '@/user/entities/user.entity';
import { CreateArticleDto } from '@/article/dto/create-article.dto';

@Controller('articles')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  createArticle(
    @User() user: User,
    @Body('article') createArticleDto: CreateArticleDto,
  ) {
    return 'art created';
  }
}
