import { Router } from "express";
import { VideoRepository } from "../modules/videos/repositories/VideoRepository";
import { login } from "../middlewares/login";

const videoRoutes = Router();
const videoRepository = new VideoRepository;

videoRoutes.post('/create', login, (request, response) => {
    videoRepository.create(request, response);
})

videoRoutes.get('/get', (request, response) => {
    videoRepository.getVideos(request, response);
})

videoRoutes.get('/search', (request, response) => {
    videoRepository.searchVideos(request, response);
})

export { videoRoutes };