import { useContext } from 'react';
import { AppContext } from '../AppContext';

function RichText({ text }) {
  const { openSearch, openProfile } = useContext(AppContext);
  const parts = text.split(/([#@]\w+)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        if (part.startsWith('#')) {
          return (
            <span
              key={i}
              className="tag"
              onClick={(e) => {
                e.stopPropagation();
                openSearch(part);
              }}
            >
              {part}
            </span>
          );
        }
        return (
          <span
            key={i}
            className="tag"
            onClick={(e) => {
              e.stopPropagation();
              openProfile(part.slice(1).toLowerCase());
            }}
          >
            {part}
          </span>
        );
      })}
    </>
  );
}

export default RichText;