const Follow = require('../models/follow-model.js');
const UserModel = require('../models/user-model.js');
const sequelize = require('../db.js');

async function usersByIds(ids) {
    if (ids.length === 0) return [];
    return UserModel.findAll({ where: { id: ids }, attributes: ['id', 'login'] });
}

class FollowService {
    async follow(followerId, followingId) {
        followingId = Number(followingId);
        if (followerId === followingId) {
            throw new Error('Нельзя подписаться на себя');
        }
        const target = await UserModel.findByPk(followingId);
        if (!target) {
            throw new Error('Пользователь не найден');
        }
        const existing = await Follow.findOne({ where: { followerId, followingId } });
        if (existing) {
            throw new Error('Подписка или запрос уже существует');
        }
        const status = target.isPrivate ? 'pending' : 'accepted';
        return Follow.create({ followerId, followingId, status });
    }

    async unfollow(followerId, followingId) {
        return Follow.destroy({ where: { followerId, followingId: Number(followingId) } });
    }

    async approveRequest(ownerId, requesterId) {
        const request = await Follow.findOne({
            where: { followerId: Number(requesterId), followingId: ownerId, status: 'pending' },
        });
        if (!request) {
            throw new Error('Заявка не найдена');
        }
        request.status = 'accepted';
        return request.save();
    }

    async rejectRequest(ownerId, requesterId) {
        return Follow.destroy({
            where: { followerId: Number(requesterId), followingId: ownerId, status: 'pending' },
        });
    }

    async removeFollower(ownerId, followerId) {
        return Follow.destroy({ where: { followerId: Number(followerId), followingId: ownerId } });
    }

    async getFollowersCount(userId) {
        return Follow.count({ where: { followingId: userId, status: 'accepted' } });
    }

    async getFollowingCount(userId) {
        return Follow.count({ where: { followerId: userId, status: 'accepted' } });
    }

    // статус отношений viewer → target (для кнопки на профиле)
    async getRelationship(viewerId, targetId) {
        targetId = Number(targetId);
        if (!viewerId) return 'none';
        if (viewerId === targetId) return 'self';
        const edge = await Follow.findOne({ where: { followerId: viewerId, followingId: targetId } });
        if (!edge) return 'none';
        return edge.status === 'pending' ? 'requested' : 'following';
    }

    async isApprovedFollower(viewerId, targetId) {
        const edge = await Follow.findOne({
            where: { followerId: viewerId, followingId: Number(targetId), status: 'accepted' },
        });
        return Boolean(edge);
    }

    // флаги отношений viewer к списку id: кого я читаю и кто читает меня
    async relationFlags(viewerId, userIds) {
        if (userIds.length === 0) return { iFollow: new Set(), followsMe: new Set() };
        const [iFollowRows, followMeRows] = await Promise.all([
            Follow.findAll({ where: { followerId: viewerId, followingId: userIds, status: 'accepted' } }),
            Follow.findAll({ where: { followerId: userIds, followingId: viewerId, status: 'accepted' } }),
        ]);
        return {
            iFollow: new Set(iFollowRows.map((r) => r.followingId)),
            followsMe: new Set(followMeRows.map((r) => r.followerId)),
        };
    }

    // список пользователей + флаги для кнопок
    async annotate(viewerId, ids) {
        const users = await usersByIds(ids);
        const { iFollow, followsMe } = await this.relationFlags(viewerId, ids);
        return ids
            .map((id) => users.find((u) => u.id === id))
            .filter(Boolean)
            .map((u) => ({
                id: u.id,
                login: u.login,
                iFollow: iFollow.has(u.id),
                followsMe: followsMe.has(u.id),
            }));
    }

    async getFollowing(userId) {
        const edges = await Follow.findAll({ where: { followerId: userId, status: 'accepted' } });
        return this.annotate(userId, edges.map((edge) => edge.followingId));
    }

    async getFollowers(userId) {
        const edges = await Follow.findAll({ where: { followingId: userId, status: 'accepted' } });
        return this.annotate(userId, edges.map((edge) => edge.followerId));
    }

    async getRequests(userId) {
        const edges = await Follow.findAll({ where: { followingId: userId, status: 'pending' } });
        return usersByIds(edges.map((edge) => edge.followerId));
    }

    async getPopular(viewerId, limit = 5) {
        const rows = await Follow.findAll({
            attributes: ['followingId', [sequelize.fn('COUNT', sequelize.col('followerId')), 'cnt']],
            where: { status: 'accepted' },
            group: ['followingId'],
            order: [[sequelize.fn('COUNT', sequelize.col('followerId')), 'DESC']],
            limit,
        });
        const ids = rows.map((r) => r.followingId).filter((id) => id !== viewerId);
        const users = await UserModel.findAll({ where: { id: ids }, attributes: ['id', 'login', 'isPrivate'] });
        const countById = new Map(rows.map((r) => [r.followingId, Number(r.get('cnt'))]));

        let relById = new Map();
        if (viewerId) {
            const myEdges = await Follow.findAll({ where: { followerId: viewerId, followingId: ids } });
            relById = new Map(myEdges.map((e) => [e.followingId, e.status === 'pending' ? 'requested' : 'following']));
        }

        return ids.map((id) => {
            const user = users.find((u) => u.id === id);
            return {
                id,
                login: user ? user.login : '',
                isPrivate: user ? user.isPrivate : false,
                followers: countById.get(id) ?? 0,
                relationship: relById.get(id) ?? 'none',
            };
        });
    }
}

module.exports = new FollowService();