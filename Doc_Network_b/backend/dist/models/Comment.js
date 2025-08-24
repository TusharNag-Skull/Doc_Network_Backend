var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Table, Column, Model, DataType, ForeignKey, BelongsTo, Index } from 'sequelize-typescript';
import { User } from './User.js';
import { Post } from './Post.js';
let Comment = class Comment extends Model {
};
__decorate([
    Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
], Comment.prototype, "id", void 0);
__decorate([
    ForeignKey(() => Post),
    Index,
    Column({ type: DataType.INTEGER, allowNull: false })
], Comment.prototype, "postId", void 0);
__decorate([
    BelongsTo(() => Post)
], Comment.prototype, "post", void 0);
__decorate([
    ForeignKey(() => User),
    Index,
    Column({ type: DataType.INTEGER, allowNull: false })
], Comment.prototype, "authorId", void 0);
__decorate([
    BelongsTo(() => User, 'authorId')
], Comment.prototype, "author", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: false })
], Comment.prototype, "text", void 0);
Comment = __decorate([
    Table({ tableName: 'comments', timestamps: true })
], Comment);
export { Comment };
