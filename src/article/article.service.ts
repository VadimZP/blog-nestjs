import { CreateArticleDto } from '@/article/dto/create-article.dto';
import { Article } from '@/article/entities/article.entity';
import { User } from '@/user/entities/user.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
  ) {}

  async createArticle(user: User, createArticleDto: CreateArticleDto) {
    const article = new Article();

    Object.assign(article, createArticleDto);

    if (!article.tagList) {
      article.tagList = [];
    }

    article.slug = 'slug-text';
    article.author = user;

    return await this.articleRepository.save(article);
  }
}
