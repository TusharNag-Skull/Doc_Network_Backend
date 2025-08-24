import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany, Index } from 'sequelize-typescript';
import { User } from './User.js';
import { Comment } from './Comment.js';
import { Like } from './Like.js';

@Table({ tableName: 'posts', timestamps: true })
export class Post extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @ForeignKey(() => User)
  @Index
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare authorId: number;

  @BelongsTo(() => User, 'authorId')
  declare author?: User;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare contentText: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare imageUrl?: string | null;

  @HasMany(() => Comment)
  declare comments?: Comment[];

  @HasMany(() => Like)
  declare likes?: Like[];
}


