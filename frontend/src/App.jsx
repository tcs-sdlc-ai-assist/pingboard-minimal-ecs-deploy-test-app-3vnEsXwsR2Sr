import { useState, useEffect } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchMessages() {
    try {
      const response = await fetch('/api/messages');
      if (!response.ok) {
        throw new Error('Server responded with ' + response.status);
      }
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      setError('Failed to load messages');
    }
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  async function handleSend() {
    if (!text.trim() || loading) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() }),
      });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        setError(errData.message || errData.error || 'Failed to send message');
        return;
      }
      setText('');
      await fetchMessages();
    } catch (err) {
      setError('Failed to send message');
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      handleSend();
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>PingBoard</h1>

      <div style={styles.inputRow}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          disabled={loading}
          style={styles.input}
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || loading}
          style={styles.button}
        >
          Send
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {messages.length > 0 ? (
        <ul style={styles.list}>
          {messages.map((msg) => (
            <li key={msg.id} style={styles.listItem}>
              <span style={styles.messageText}>{msg.text}</span>
              <span style={styles.messageDate}>
                {new Date(msg.createdAt).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        !loading && <p style={styles.empty}>No messages yet</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '24px 16px',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  heading: {
    fontSize: '24px',
    marginBottom: '16px',
  },
  inputRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
  },
  input: {
    flex: 1,
    padding: '8px 12px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    outline: 'none',
  },
  button: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#0070f3',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  error: {
    color: '#e00',
    fontSize: '14px',
    margin: '0 0 12px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    padding: '10px 0',
    borderBottom: '1px solid #eee',
  },
  messageText: {
    fontSize: '14px',
  },
  messageDate: {
    fontSize: '12px',
    color: '#888',
    marginLeft: '12px',
    whiteSpace: 'nowrap',
  },
  empty: {
    color: '#888',
    fontSize: '14px',
  },
};

export default App;
