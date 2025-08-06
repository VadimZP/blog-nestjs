import { User } from '@/user/entities/user.entity';

export type TUser = Omit<User, 'hashPassword' | 'password'>;

export interface IUserResponse {
  user: TUser & { token: string };
}
