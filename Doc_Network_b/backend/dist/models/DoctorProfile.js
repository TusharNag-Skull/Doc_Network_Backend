var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index } from 'sequelize-typescript';
import { User } from './User.js';
let DoctorProfile = class DoctorProfile extends Model {
};
__decorate([
    Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
], DoctorProfile.prototype, "id", void 0);
__decorate([
    ForeignKey(() => User),
    Index({ unique: true }),
    Column({ type: DataType.INTEGER, allowNull: false })
], DoctorProfile.prototype, "userId", void 0);
__decorate([
    BelongsTo(() => User)
], DoctorProfile.prototype, "user", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "fullName", void 0);
__decorate([
    Index,
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "specialization", void 0);
__decorate([
    Index,
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "location", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: true })
], DoctorProfile.prototype, "yearsOfExperience", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "hospitalOrClinic", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: true })
], DoctorProfile.prototype, "education", void 0);
__decorate([
    Column({ type: DataType.ENUM('Female', 'Male', 'Non-binary', 'Prefer not to say'), allowNull: true })
], DoctorProfile.prototype, "gender", void 0);
__decorate([
    Column({ type: DataType.DATEONLY, allowNull: true })
], DoctorProfile.prototype, "dateOfBirth", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "country", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "stateProvince", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "city", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "phone", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: true })
], DoctorProfile.prototype, "languages", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: true })
], DoctorProfile.prototype, "bio", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], DoctorProfile.prototype, "licenseFileUrl", void 0);
__decorate([
    Column({ type: DataType.ENUM('pending', 'approved', 'rejected'), allowNull: false, defaultValue: 'pending' })
], DoctorProfile.prototype, "verificationStatus", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: true })
], DoctorProfile.prototype, "verifiedByAdminId", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: true })
], DoctorProfile.prototype, "verificationNotes", void 0);
DoctorProfile = __decorate([
    Table({ tableName: 'doctor_profiles', timestamps: true })
], DoctorProfile);
export { DoctorProfile };
