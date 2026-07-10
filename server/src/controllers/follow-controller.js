const followService = require('../service/follow-service.js');

class FollowController {
    async follow(req, res) {
        try {
            return res.json(await followService.follow(req.user.id, req.params.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async unfollow(req, res) {
        try {
            await followService.unfollow(req.user.id, req.params.id);
            return res.json({ message: 'Отписались' });
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async approve(req, res) {
        try {
            return res.json(await followService.approveRequest(req.user.id, req.params.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async reject(req, res) {
        try {
            await followService.rejectRequest(req.user.id, req.params.id);
            return res.json({ message: 'Заявка отклонена' });
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async removeFollower(req, res) {
        try {
            await followService.removeFollower(req.user.id, req.params.id);
            return res.json({ message: 'Подписчик удалён' });
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async getFollowing(req, res) {
        try {
            return res.json(await followService.getFollowing(req.user.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async getFollowers(req, res) {
        try {
            return res.json(await followService.getFollowers(req.user.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async getRequests(req, res) {
        try {
            return res.json(await followService.getRequests(req.user.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async getPopular(req, res) {
        try {
            return res.json(await followService.getPopular(req.user?.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }
}

module.exports = new FollowController();