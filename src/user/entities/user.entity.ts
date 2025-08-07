import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Article } from '@/article/entities/article.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  username: string;

  @Column()
  email: string;

  @Column()
  password?: string;

  @Column({ default: '' })
  bio: string;

  @Column({ default: '' })
  image: string;

  @OneToMany(() => Article, (article) => article.author)
  articles: Article[];

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword?() {
    if (this.password) {
      const result = await bcrypt.hash(this.password, 10);
      this.password = result;
    }
  }
}
