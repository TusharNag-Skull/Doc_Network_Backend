import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index } from 'sequelize-typescript';
import { User } from './User.js';

export type VerificationStatus = 'pending' | 'approved' | 'rejected';

@Table({ tableName: 'doctor_profiles', timestamps: true })
export class DoctorProfile extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @ForeignKey(() => User)
  @Index({ unique: true })
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare userId: number;

  @BelongsTo(() => User)
  declare user?: User;

  @Column({ type: DataType.STRING, allowNull: true })
  declare fullName?: string | null;

  @Index
  @Column({ type: DataType.STRING, allowNull: true })
  declare specialization?: string | null;

  @Index
  @Column({ type: DataType.STRING, allowNull: true })
  declare location?: string | null; // legacy; keep for backward compatibility

  @Column({ type: DataType.INTEGER, allowNull: true })
  declare yearsOfExperience?: number | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare hospitalOrClinic?: string | null;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare education?: string | null;

  // Personal info additions
  @Column({ type: DataType.ENUM('Female', 'Male', 'Non-binary', 'Prefer not to say'), allowNull: true })
  declare gender?: 'Female' | 'Male' | 'Non-binary' | 'Prefer not to say' | null;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  declare dateOfBirth?: string | null; // YYYY-MM-DD

  @Column({ type: DataType.STRING, allowNull: true })
  declare country?: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare stateProvince?: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare city?: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare phone?: string | null;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare languages?: string | null; // comma-separated list

  @Column({ type: DataType.TEXT, allowNull: true })
  declare bio?: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare licenseFileUrl?: string | null;

  @Column({ type: DataType.ENUM('pending', 'approved', 'rejected'), allowNull: false, defaultValue: 'pending' })
  declare verificationStatus: VerificationStatus;

  @Column({ type: DataType.INTEGER, allowNull: true })
  declare verifiedByAdminId?: number | null;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare verificationNotes?: string | null;
}


