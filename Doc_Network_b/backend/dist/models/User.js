var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Table, Column, Model, DataType, HasOne, HasMany, DefaultScope, Index, } from 'sequelize-typescript';
import { DoctorProfile } from './DoctorProfile.js';
import { Post } from './Post.js';
import { Comment } from './Comment.js';
import { Like } from './Like.js';
import { Connection } from './Connection.js';
let User = class User extends Model {
};
__decorate([
    Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
], User.prototype, "id", void 0);
__decorate([
    Index({ unique: true }),
    Column({ type: DataType.STRING, allowNull: false })
], User.prototype, "email", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: false })
], User.prototype, "passwordHash", void 0);
__decorate([
    Column({ type: DataType.ENUM('doctor', 'admin'), allowNull: false, defaultValue: 'doctor' })
], User.prototype, "role", void 0);
__decorate([
    HasOne(() => DoctorProfile)
], User.prototype, "profile", void 0);
__decorate([
    HasMany(() => Post)
], User.prototype, "posts", void 0);
__decorate([
    HasMany(() => Comment)
], User.prototype, "comments", void 0);
__decorate([
    HasMany(() => Like)
], User.prototype, "likes", void 0);
__decorate([
    HasMany(() => Connection, 'requesterId')
], User.prototype, "requestedConnections", void 0);
__decorate([
    HasMany(() => Connection, 'addresseeId')
], User.prototype, "receivedConnections", void 0);
User = __decorate([
    DefaultScope(() => ({
        attributes: { exclude: ['passwordHash'] },
    })),
    Table({ tableName: 'users', timestamps: true })
], User);
export { User };
