const Router = require('express').Router;
const userController = require('../controllers/user-controller.js');
const authMiddleware = require('../middlewares/auth-middleware.js');
const movieController = require('../controllers/movie-controller.js');
const userMovieController = require('../controllers/user-movie-controller.js');
const reviewController = require('../controllers/review-controller.js');
const followController = require('../controllers/follow-controller.js');
const optionalAuth = require('../middlewares/optional-auth-middleware.js');

const router = new Router();

// Auth routes
router.post('/registration', userController.registration);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.get('/refresh', userController.refresh);

// Movie routes
router.get('/movies/popular', movieController.getPopular);
router.get('/movies/premieres', movieController.getPremieres);
router.get('/movies/search', movieController.search);
router.get('/movies/films', movieController.getPopularFilms);
router.get('/movies/series', movieController.getPopularSeries);
router.get('/movies/filters', movieController.getFilters);
router.get('/movies/discover', movieController.discover);
router.get('/movies/:id/full', movieController.getMoviePage);
router.get('/movies/:id/similars', movieController.getSimilars);
router.get('/movies/:id/staff', movieController.getStaff);
router.get('/movies/:id/videos', movieController.getVideos);
router.get('/movies/:id', movieController.getById);


// User movie list routes
router.get('/my-movies', authMiddleware, userMovieController.getMy);
router.post('/my-movies', authMiddleware, userMovieController.add);
router.delete('/my-movies/:kinopoiskId', authMiddleware, userMovieController.remove);
router.get('/my-movies/full', authMiddleware, userMovieController.getMyFull);

// Review routes
router.get('/reviews/:kinopoiskId', reviewController.getByMovie);
router.post('/reviews', authMiddleware, reviewController.add);
router.delete('/reviews/:kinopoiskId', authMiddleware, reviewController.remove);

// Users / follow
router.get('/users/search', optionalAuth, userController.searchUsers);
router.get('/users/popular', optionalAuth, followController.getPopular);
router.get('/users/:id', optionalAuth, userController.getProfile);
router.patch('/me', authMiddleware, userController.updateMe);
router.post('/follow/:id', authMiddleware, followController.follow);
router.delete('/follow/:id', authMiddleware, followController.unfollow);
router.post('/requests/:id/approve', authMiddleware, followController.approve);
router.post('/requests/:id/reject', authMiddleware, followController.reject);
router.delete('/followers/:id', authMiddleware, followController.removeFollower);
router.get('/followers', authMiddleware, followController.getFollowers);
router.get('/following', authMiddleware, followController.getFollowing);
router.get('/requests', authMiddleware, followController.getRequests);
router.get('/friends', authMiddleware, followController.getFollowing);

// User stats route
router.get('/profile/stats', authMiddleware, userController.getStats);

module.exports = router