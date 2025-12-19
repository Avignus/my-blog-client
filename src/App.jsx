import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useArticles, useCreateArticle } from './hooks/useArticles';

// 1. Initialize QueryClient
const queryClient = new QueryClient();

function ArticleList() {
  const { data: articles, isLoading, error } = useArticles();
  const createMutation = useCreateArticle();
  
  // Local form state
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !body) return;

    // Trigger the mutation
    createMutation.mutate({ title, body, published: true });
    setTitle('');
    setBody('');
  };

  if (isLoading) return <div aria-busy="true">Loading articles...</div>;
  if (error) return <div role="alert">Error loading data</div>;

  return (
    <main style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>Latest Articles</h1>
      
      {/* Accessible Form */}
      <form onSubmit={handleSubmit} aria-label="Create new article" style={{ marginBottom: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="title" style={{ display: 'block', fontWeight: 'bold' }}>Title</label>
          <input 
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
            required 
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="body" style={{ display: 'block', fontWeight: 'bold' }}>Content</label>
          <textarea 
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', minHeight: '80px' }}
            required
          />
        </div>
        <button 
          type="submit" 
          disabled={createMutation.isPending}
          style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
        >
          {createMutation.isPending ? 'Publishing...' : 'Publish Article'}
        </button>
      </form>

      {/* Accessible List */}
      <section aria-label="Article Feed">
        {articles.map((article) => (
          <article 
            key={article.id} 
            style={{ borderBottom: '1px solid #ccc', padding: '1rem 0' }}
          >
            <h2 style={{ margin: '0 0 0.5rem 0' }}>{article.title}</h2>
            <p>{article.body}</p>
            <time 
              dateTime={article.created_at} 
              style={{ fontSize: '0.8rem', color: '#666' }}
            >
              {new Date(article.created_at).toLocaleDateString()}
            </time>
          </article>
        ))}
      </section>
    </main>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ArticleList />
    </QueryClientProvider>
  );
}
