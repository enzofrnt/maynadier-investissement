import { Route, Routes } from 'react-router';

import { PATHS } from '@/config/site';
import { useScrollToHash } from '@/lib/useScrollToHash';
import { AccessPage } from '@/pages/access/AccessPage';
import { HomePage } from '@/pages/home/HomePage';
import { LegalPage } from '@/pages/legal/LegalPage';
import { NewsPage } from '@/pages/news/NewsPage';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { RecommendPage } from '@/pages/recommend/RecommendPage';
import { SimulatorsPage } from '@/pages/simulators/SimulatorsPage';
import { SolutionsPage } from '@/pages/solutions/SolutionsPage';

export function App() {
  useScrollToHash();

  return (
    <Routes>
      <Route path={PATHS.home} element={<HomePage />} />
      <Route path={PATHS.solutions} element={<SolutionsPage />} />
      <Route path={PATHS.news} element={<NewsPage />} />
      <Route path={PATHS.simulators} element={<SimulatorsPage />} />
      <Route path={PATHS.access} element={<AccessPage />} />
      <Route path={PATHS.recommend} element={<RecommendPage />} />
      <Route path={PATHS.legal} element={<LegalPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
