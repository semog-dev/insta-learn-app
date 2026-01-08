import { Injectable } from '@angular/core';
import { FeedVideo } from '../models/feed-video.model';

@Injectable({
  providedIn: 'root',
})
export class FeedService {
  getVideos(): FeedVideo[] {
    return [
      {
        id: 1,
        title: 'Esse detalhe muda seus prompts',
        description: 'Um detalhe que transforma seus prompts',
        url: 'assets/videos/balta.mp4',
      },
      {
        id: 2,
        title: 'Linguagens de programação',
        description:
          'Esse é meu top 5 liguagens de programação para aprender backend',
        url: 'assets/videos/space.mp4',
      },
      {
        id: 3,
        title: 'Hacker invade Github',
        description:
          'Hacker invade Github e ganha o maior Bug BOunty da história da empresa',
        url: 'assets/videos/filipe.mp4',
      },
    ];
  }
}
