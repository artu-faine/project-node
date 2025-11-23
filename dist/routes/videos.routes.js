"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.videoRoutes = void 0;
const express_1 = require("express");
const VideoRepository_1 = require("../modules/videos/repositories/VideoRepository");
const login_1 = require("../middlewares/login");
const videoRoutes = (0, express_1.Router)();
exports.videoRoutes = videoRoutes;
const videoRepository = new VideoRepository_1.VideoRepository;
videoRoutes.post('/create', login_1.login, (request, response) => {
    videoRepository.create(request, response);
});
videoRoutes.get('/get', (request, response) => {
    videoRepository.getVideos(request, response);
});
videoRoutes.get('/search', (request, response) => {
    videoRepository.searchVideos(request, response);
});
