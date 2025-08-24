var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index } from 'sequelize-typescript';
import { User } from './User.js';
let Connection = class Connection extends Model {
};
__decorate([
    Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
], Connection.prototype, "id", void 0);
__decorate([
    ForeignKey(() => User),
    Index,
    Column({ type: DataType.INTEGER, allowNull: false })
], Connection.prototype, "requesterId", void 0);
__decorate([
    BelongsTo(() => User, 'requesterId')
], Connection.prototype, "requester", void 0);
__decorate([
    ForeignKey(() => User),
    Index,
    Column({ type: DataType.INTEGER, allowNull: false })
], Connection.prototype, "addresseeId", void 0);
__decorate([
    BelongsTo(() => User, 'addresseeId')
], Connection.prototype, "addressee", void 0);
__decorate([
    Column({ type: DataType.ENUM('pending', 'accepted', 'rejected'), allowNull: false, defaultValue: 'pending' })
], Connection.prototype, "status", void 0);
Connection = __decorate([
    Table({ tableName: 'connections', timestamps: true })
], Connection);
export { Connection };
