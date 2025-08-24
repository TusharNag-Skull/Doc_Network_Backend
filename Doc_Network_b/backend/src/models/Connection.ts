import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index } from 'sequelize-typescript';
import { User } from './User.js';

export type ConnectionStatus = 'pending' | 'accepted' | 'rejected';

@Table({ tableName: 'connections', timestamps: true })
export class Connection extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @ForeignKey(() => User)
  @Index
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare requesterId: number;

  @BelongsTo(() => User, 'requesterId')
  declare requester?: User;

  @ForeignKey(() => User)
  @Index
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare addresseeId: number;

  @BelongsTo(() => User, 'addresseeId')
  declare addressee?: User;

  @Column({ type: DataType.ENUM('pending', 'accepted', 'rejected'), allowNull: false, defaultValue: 'pending' })
  declare status: ConnectionStatus;
}


