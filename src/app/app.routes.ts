import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BlogIndexComponent } from './pages/blog-index/blog-index.component';
import { BlogPostComponent } from './pages/blog-post/blog-post.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { CvComponent } from './pages/cv/cv.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Yuko Pangestu — Senior Product Engineer' },
  { path: 'portfolio', component: PortfolioComponent, title: 'Portfolio — Yuko Pangestu' },
  { path: 'cv', component: CvComponent, title: 'CV — Yuko Pangestu' },
  { path: 'blog', component: BlogIndexComponent, title: 'Blog — Yuko Pangestu' },
  { path: 'blog/:slug', component: BlogPostComponent },
];
