import {
  Table,
  Column,
  Model,
  DataType,
  HasOne,
  HasMany,
  DefaultScope,
  Index,
} from 'sequelize-typescript';
import { DoctorProfile } from './DoctorProfile.js';
import { Post } from './Post.js';
import { Comment } from './Comment.js';
import { Like } from './Like.js';
import { Connection } from './Connection.js';

export type UserRole = 'doctor' | 'admin';

@DefaultScope(() => ({
  attributes: { exclude: ['passwordHash'] },
}))
@Table({ tableName: 'users', timestamps: true })
export class User extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Index({ unique: true })
  @Column({ type: DataType.STRING, allowNull: false })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare passwordHash: string;

  @Column({ type: DataType.ENUM('doctor', 'admin'), allowNull: false, defaultValue: 'doctor' })
  declare role: UserRole;

  @HasOne(() => DoctorProfile)
  declare profile?: DoctorProfile;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  declare emailVerified: boolean;

  @Column({ type: DataType.STRING, allowNull: true })
  declare emailVerificationToken?: string | null;

  @Column({ type: DataType.DATE, allowNull: true })
  declare emailVerificationTokenExpiresAt?: Date | null;

  @HasMany(() => Post)
  declare posts?: Post[];

  @HasMany(() => Comment)
  declare comments?: Comment[];

  @HasMany(() => Like)
  declare likes?: Like[];

  @HasMany(() => Connection, 'requesterId')
  declare requestedConnections?: Connection[];

  @HasMany(() => Connection, 'addresseeId')
  declare receivedConnections?: Connection[];
}


