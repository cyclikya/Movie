const userService = require('../service/user-service.js');

class UserController {
    async registration(req, res, next) {
        try {
            const { email, login, password } = req.body;
            const userData = await userService.registration(email, login, password);

            res.cookie('refreshToken', userData.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true })

            return res.json(userData);
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async login(req, res, next) {
        try {
            const { identifier, password } = req.body;
            const userData = await userService.login(identifier, password);

            res.cookie('refreshToken', userData.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
            return res.json(userData);
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async logout(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            await userService.logout(refreshToken);
            res.clearCookie('refreshToken');
            return res.json({ message: 'Вы вышли из системы' });
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async refresh(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const userData = await userService.refresh(refreshToken);

            res.cookie('refreshToken', userData.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
            return res.json(userData);
        } catch (e) {
            return res.status(401).json({ message: e.message });
        }
    }

    async getUsers(req, res, next) {
        try {
            const users = await userService.getAllUsers();
            return res.json(users);
        } catch (e) {
            return res.status(401).json({ message: e.message });
        }
    }

    async searchUsers(req, res, next) {
        try {
            const users = await userService.searchUsers(req.query.q, req.user?.id);
            return res.json(users);
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }
    
    async getStats(req, res) {
        try {
            const stats = await userService.getStats(req.user.id);
            return res.json(stats);
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }

    async updateMe(req, res) {
        try {
            return res.json(await userService.setPrivacy(req.user.id, req.body.isPrivate));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }   
    
    async getProfile(req, res) {
        try {
            return res.json(await userService.getUserProfile(req.user?.id, req.params.id));
        } catch (e) {
            return res.status(400).json({ message: e.message });
        }
    }
}

module.exports = new UserController()
