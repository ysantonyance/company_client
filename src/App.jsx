import { useEffect, useState } from 'react';
import { fetchCompanyItems } from './api/companyApi';

export default function App() {
    const [endpoint, setEndpoint] = useState('/news/');
    const [items, setItems] = useState([]);
    const [status, setStatus] = useState('Loading...');
    const [statusType, setStatusType] = useState('loading'); // 'loading' | 'online' | 'error'
    const [error, setError] = useState('');

    const loadData = async (targetEndpoint = endpoint) => {
        setStatus('Sending GET request...');
        setStatusType('loading');
        setError('');
        try {
            const data = await fetchCompanyItems(targetEndpoint);
            setItems(Array.isArray(data) ? data : data.results || []);
            setStatus('Connected to Django API');
            setStatusType('online');
        } catch (err) {
            setStatus('Connection error');
            setStatusType('error');
            setError(
                err.response
                    ? `Django returned ${err.response.status}: ${JSON.stringify(err.response.data)}`
                    : 'Could not reach http://127.0.0.1:8000. Check your server and CORS settings.'
            );
        }
    };

    useEffect(() => {
        loadData(endpoint);
    }, [endpoint]);

    const getTagClass = (item) => {
        if (item.tag_type === 'urgent' || item.tag === 'СРОЧНО' || item.tag === 'URGENT') {
            return 'news-tag urgent';
        }
        if (item.tag_type === 'win' || item.tag === 'ДОМИНАЦИЯ' || item.tag === 'WIN') {
            return 'news-tag win';
        }
        return 'news-tag';
    };

    return (
        <div className="page-shell">
            <header className="empire-header">
                <div className="brand-group">
                    <span className="brand-title">Company_site</span>
                    <span className="brand-pill">React Client</span>
                </div>

                <div className={`status-badge ${statusType}`}>
                    <span className="status-dot" />
                    <span>{status}</span>
                </div>
            </header>

            <main className="empire-main">
                <div className="empire-card">
                    <div className="card-top">
                        <h1>Latest News</h1>
                        <p className="card-subtitle">
                            Read-only view — data is fetched directly from the local Django REST API.
                        </p>
                    </div>

                    <div className="toolbar">
                        <span className="toolbar-label">Endpoint:</span>
                        <input
                            value={endpoint}
                            onChange={(e) => setEndpoint(e.target.value)}
                            placeholder="/news/"
                        />
                        <button className="refresh-btn" onClick={() => loadData(endpoint)}>
                            Refresh GET
                        </button>
                    </div>

                    {error && <div className="error-banner">{error}</div>}

                    <div className="feed-header">
                        <h2>News Feed</h2>
                        <span className="count-pill">{items.length} items</span>
                    </div>

                    {items.length > 0 ? (
                        <div className="news-feed">
                            {items.map((item, idx) => (
                                <article key={item.id ?? idx} className="news-card">
                  <span className={getTagClass(item)}>
                    {item.tag || item.title || item.name || `Item #${item.id ?? idx + 1}`}
                  </span>
                                    <p className="news-text">
                                        {item.description || (item.tag ? item.title : '')}
                                    </p>
                                </article>
                            ))}
                        </div>
                    ) : (
                        !error && (
                            <div className="empty-state">
                                No items available for this endpoint.
                            </div>
                        )
                    )}
                </div>
            </main>

            <footer className="empire-footer">
                © 2026 Karina&apos;s Empire • React + Django REST Framework Client
            </footer>
        </div>
    );
}
