import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index, Unique } from 'sequelize-typescript';
import { User } from './User.js';
import { Post } from './Post.js';

@Table({ tableName: 'likes', timestamps: true })
export class Like extends Model {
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
  declare userId: number;

  @BelongsTo(() => User)
  declare user?: User;
}


