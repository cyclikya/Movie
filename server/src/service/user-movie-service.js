const UserMovie = require('../models/user-movie-model.js');
const Review = require('../models/review-model.js');
const movieService = require('./movie-service.js');

const ALLOWED_STATUSES = ['planned', 'watching', 'watched'];

class UserMovieService {
    async addToList(userId, kinopoiskId, status) {
        if (!ALLOWED_STATUSES.includes(status)) {
            throw new Error('Недопустимый статус списка');
        }
        const existing = await UserMovie.findOne({ where: { userId, kinopoiskId } });
        if (existing) {
            existing.status = status;
            return existing.save();
        }
        // новый фильм — тянем данные ОДИН раз и сохраняем
        const details = await movieService.getById(kinopoiskId).catch(() => null);
        return UserMovie.create({
            userId,
            kinopoiskId,
            status,
            title: details?.title ?? '',
            poster: details?.poster ?? '',
            year: details?.year ?? 0,
            rating: details?.ratingKp ?? 0,
        });
    }

    async getMyList(userId, status) {
        const where = { userId };
        if (status) where.status = status;
        const items = await UserMovie.findAll({ where });
        const reviews = await Review.findAll({ where: { userId } });
        return items.map((i) => {
            const review = reviews.find((r) => r.kinopoiskId === i.kinopoiskId);
            return {
                kinopoiskId: i.kinopoiskId,
                status: i.status,
                rating: review ? review.rating : null,
            };
        });
    }
    
    async getMyListFull(userId, status) {
        const where = { userId };
        if (status) where.status = status;
        const items = await UserMovie.findAll({ where });
        const reviews = await Review.findAll({ where: { userId } });

        return items
            .filter((item) => item.title) // ещё не заполненные не показываем
            .map((item) => {
                const review = reviews.find((r) => r.kinopoiskId === item.kinopoiskId);
                return {
                    id: item.kinopoiskId,
                    title: item.title,
                    poster: item.poster,
                    year: item.year,
                    rating: item.rating,
                    cover: '',
                    status: item.status,
                    userRating: review ? review.rating : null,
                };
            });
    }
}

module.exports = new UserMovieService();