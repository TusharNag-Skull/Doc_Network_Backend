var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany, Index } from 'sequelize-typescript';
import { User } from './User.js';
import { Comment } from './Comment.js';
import { Like } from './Like.js';
let Post = class Post extends Model {
};
__decorate([
    Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
], Post.prototype, "id", void 0);
__decorate([
    ForeignKey(() => User),
    Index,
    Column({ type: DataType.INTEGER, allowNull: false })
], Post.prototype, "authorId", void 0);
__decorate([
    BelongsTo(() => User, 'authorId')
], Post.prototype, "author", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: false })
], Post.prototype, "contentText", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true })
], Post.prototype, "imageUrl", void 0);
__decorate([
    HasMany(() => Comment)
], Post.prototype, "comments", void 0);
__decorate([
    HasMany(() => Like)
], Post.prototype, "likes", void 0);
Post = __decorate([
    Table({ tableName: 'posts', timestamps: true })
], Post);
export { Post };
