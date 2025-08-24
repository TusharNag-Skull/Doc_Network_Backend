import { Sequelize } from 'sequelize-typescript';
import { loadEnv } from '../utils/env.js';
import { User } from '../models/User.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { Post } from '../models/Post.js';
import { Comment } from '../models/Comment.js';
import { Like } from '../models/Like.js';
import { Connection } from '../models/Connection.js';
const env = loadEnv();
export const sequelize = new Sequelize({
    dialect: 'postgres',
    host: env.DB_HOST || 'localhost',
    port: Number(env.DB_PORT || 5432),
    database: env.DB_NAME || 'docnetwork',
    username: env.DB_USER || 'docnet',
    password: env.DB_PASSWORD || 'docnet',
    logging: false,
    models: [User, DoctorProfile, Post, Comment, Like, Connection],
});
