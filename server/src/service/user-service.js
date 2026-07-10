const UserModel = require('../models/user-model.js');
const bcrypt = require('bcrypt');
const UserDto = require('../dtos/user-dtos.js');
const tokenService = require('./token-service.js');
const { Op, fn, col, where } = require('sequelize');
const followService = require('./follow-service.js');
const userMovieService = require('./user-movie-service.js');

class UserService {
    async registration(email, login, password) {
        const byEmail = await UserModel.findOne({ where: { email } });
        if (byEmail) throw new Error(`Пользователь с почтой ${email} уже существует`);
        const byLogin = await UserModel.findOne({ where: { login } });
        if (byLogin) throw new Error(`Логин ${login} уже занят`);

        const hashPassword = await bcrypt.hash(password, 3);
        const user = await UserModel.create({ email, login, password: hashPassword });

        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });
        await tokenService.saveToken(userDto.id, tokens.refreshToken);
        return { ...tokens, user: userDto };
    } 
    
    async login(identifier, password) {
        const user = await UserModel.findOne({
            where: { [Op.or]: [{ email: identifier }, { login: identifier }] },
        });
        if (!user) throw new Error('Пользователь не найден');
        const isPassEquals = await bcrypt.compare(password, user.password);
        if (!isPassEquals) throw new Error('Неверный пароль');

        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });
        await tokenService.saveToken(userDto.id, tokens.refreshToken);
        return { ...tokens, user: userDto };
    }

    async logout(refreshToken) {
        const token = await tokenService.removeToken(refreshToken);
        return token;
    }

    async refresh(refreshToken) {
        if (!refreshToken) {
            throw new Error('Не авторизован');
        }
        const userData = tokenService.validateRefreshToken(refreshToken);
        const tokenFromDb = await tokenService.findToken(refreshToken);
        if (!userData || !tokenFromDb) {
            throw new Error('Не авторизован');
        }

        const user = await UserModel.findOne({ where: { id: userData.id } });
        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });
        await tokenService.saveToken(userDto.id, tokens.refreshToken);
        return { ...tokens, user: userDto };
    }

    async getAllUsers() {
        const users = await UserModel.findAll();
        return users;
    }

    async searchUsers(query, excludeUserId) {
        const conditions = [{ login: { [Op.iLike]: `%${query}%` } }];
        if (excludeUserId) conditions.push({ id: { [Op.ne]: excludeUserId } });
        return UserModel.findAll({
            where: { [Op.and]: conditions },
            attributes: ['id', 'login'],
            order: [['login', 'ASC']],
        });
    }

    async getStats(userId) {
        const [followers, following, list] = await Promise.all([
            followService.getFollowersCount(userId),
            followService.getFollowingCount(userId),
            userMovieService.getMyList(userId),
        ]);
        const count = (status) => list.filter((item) => item.status === status).length;
        return {
            followers,
            following,
            planned: count('planned'),
            watching: count('watching'),
            watched: count('watched'),
        };
    }

    async getUserProfile(viewerId, targetId) {
        targetId = Number(targetId);
        const user = await UserModel.findByPk(targetId, { attributes: ['id', 'login', 'email', 'isPrivate'] });
        if (!user) {
            throw new Error('Пользователь не найден');
        }

        const isSelf = viewerId === targetId;
        const [relationship, followers, following] = await Promise.all([
            followService.getRelationship(viewerId, targetId),
            followService.getFollowersCount(targetId),
            followService.getFollowingCount(targetId),
        ]);

        const canView = isSelf || !user.isPrivate || relationship === 'following';

        const profile = {
            id: user.id,
            login: user.login,
            isPrivate: user.isPrivate,
            isSelf,
            relationship,
            followers,
            following,
            canView,
            list: [],

        };

        if (isSelf) {
            profile.email = user.email;
        }
        
        if (canView) {
            profile.list = await userMovieService.getMyListFull(targetId);
        }

        return profile;
    }

    async setPrivacy(userId, isPrivate) {
        const user = await UserModel.findByPk(userId);
        if (!user) throw new Error('Пользователь не найден');
        user.isPrivate = Boolean(isPrivate);
        await user.save();
        return { id: user.id, isPrivate: user.isPrivate };
    }
}

module.exports = new UserService()