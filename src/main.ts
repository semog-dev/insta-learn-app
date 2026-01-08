import { AppModule } from './app/app.module';
import { platformBrowser } from '@angular/platform-browser';

import { register } from 'swiper/element/bundle';

register();

platformBrowser()
  .bootstrapModule(AppModule)
  .catch((err) => console.log(err));
