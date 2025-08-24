import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index } from 'sequelize-typescript';
import { User } from './User.js';
import { Post } from './Post.js';

@Table({ tableName: 'comments', timestamps: true })
export class Comment extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @ForeignKey(() => Post)
  @Index
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare postId: number;

  @BelongsTo(() => Post)
  declare post?: Post;

  @ForeignKey(() => User)
  @Index
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare authorId: number;

  @BelongsTo(() => User, 'authorId')
  declare author?: User;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare text: string;
}


