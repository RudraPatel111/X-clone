import { useState } from 'react';

const MAX = 280;

function Composer({ onPost, placeholder }) {
  const [text, setText] = useState('');
  const remaining = MAX - text.length;

  function handleSubmit() {
    onPost(text.trim());
    setText('');
  }

  return (
    <div className="composer">
      <div className="avatar">Y</div>
      <div className="composer-main">
        <textarea
          className="composer-input"
          placeholder={placeholder || 'What is happening?!'}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="composer-footer">
          <span className={remaining < 0 ? 'counter over' : 'counter'}>{remaining}</span>
          <button
            className="post-btn small"
            disabled={text.trim() === '' || remaining < 0}
            onClick={handleSubmit}
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
}

export default Composer;