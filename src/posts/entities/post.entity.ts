import { Table, Column, Model, DataType, BelongsTo } from 'sequelize-typescript';
import { User } from 'src/users//entities/user.entity';

@Table({ tableName: 'posts' })
export class Post extends Model {
  @Column(DataType.STRING)
  title: string;

  @Column(DataType.TEXT)
  content: string;

  @Column(DataType.INTEGER)
  userId: number;

  @Column({ type: DataType.INTEGER, allowNull: true })
  parentId: number | null; 

     @BelongsTo(() => User, 'userId')
  User: User;
}
