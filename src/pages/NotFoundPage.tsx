import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/ui';

export default function NotFoundPage() {
  return (
    <div className="fade-up">
      <EmptyState icon="alertTriangle" title="Страница не найдена" hint="Страница, которую вы ищете, не существует." />
      <div style={{ textAlign: 'center' }}>
        <Link to="/" className="btn btn-primary">На главную</Link>
      </div>
    </div>
  );
}
