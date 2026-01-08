import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnInit,
  QueryList,
  signal,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { FeedService } from './services/feed.service';
import { FeedVideo } from './models/feed-video.model';

@Component({
  selector: 'app-feed',
  standalone: false,
  templateUrl: './feed.page.html',
  styleUrls: ['./feed.page.scss'],
})
export class FeedPage implements AfterViewInit {
  @ViewChild('swiper', { static: true })
  swiperEl!: ElementRef<any>;

  @ViewChildren('videoPlayer')
  videos!: QueryList<ElementRef<HTMLVideoElement>>;

  private readonly feedService = inject(FeedService);

  private swiper!: any;
  private activeIndex = 0;

  feedVideos = signal<FeedVideo[]>([]);

  soundEnabled = false;

  ngAfterViewInit() {
    this.feedVideos.set(this.feedService.getVideos());

    setTimeout(() => {
      this.swiper = this.swiperEl.nativeElement.swiper;

      this.swiper.on('transitionEnd', () => {
        this.activeIndex = this.swiper.activeIndex;
        this.playActiveVideo();
      });

      this.playActiveVideo();
    }, 500);
  }

  enableSound(video: HTMLVideoElement) {
    if (this.soundEnabled) return;

    this.soundEnabled = true;
    video.muted = false;
    video.volume = 1;
  }

  private playActiveVideo() {
    this.videos.forEach((videoRef, index) => {
      const video = videoRef.nativeElement;

      if (index === this.activeIndex) {
        video.muted = !this.soundEnabled;
        video.currentTime = 0;

        setTimeout(() => {
          video.play().catch(() => {});
        }, 150);
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }
}
