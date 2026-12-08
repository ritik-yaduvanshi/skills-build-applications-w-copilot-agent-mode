import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type LoadedContent = { content: ReactNode; empty: boolean };
type Props = {
  title: string;
  description: string;
  emptyMessage: string;
  loadContent: () => Promise<LoadedContent>;
};

export function CapabilityCard({ title, description, emptyMessage, loadContent }: Props) {
  const [result, setResult] = useState<LoadedContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    loadContent()
      .then((content) => {
        if (active) setResult(content);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Unknown error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loadContent]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!loading && error && <p role="alert">Unable to load {title.toLowerCase()}: {error}</p>}
        {!loading && !error && result?.empty && <p>{emptyMessage}</p>}
        {!loading && !error && result && !result.empty && result.content}
      </div>
    </section>
  );
}
