import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'feed',
        loadChildren: () =>
          import('../features/feed/feed.module').then((m) => m.FeedPageModule),
      },
      {
        path: 'search',
        loadChildren: () =>
          import('../features/search/search.module').then(
            (m) => m.SearchPageModule
          ),
      },
      // {
      //   path: 'profile',
      //   loadChildren: () =>
      //     import('../features/profile/profile.module').then(
      //       m => m.ProfilePageModule
      //     ),
      // },
      {
        path: '',
        redirectTo: 'feed',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
