import React from 'react';

const AvatarGroup = ({ people, size = 40, maxVisible = 4 }) => {
  const visible = people.slice(0, maxVisible);
  const remaining = people.length - maxVisible;

  const circleStyle = {
    width: size,
    height: size,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #fff',
  };

  return (
    <div className="d-flex align-items-center">
      {visible.map((p, idx) => (
        <img
          title={p.name}
          key={p.id ?? idx}
          src={p.profilePicUrl}
          alt={p.name}
          style={{
            ...circleStyle,
            marginLeft: idx ? -size / 3 : 0,
            zIndex: 10 - idx,
          }}
        />
      ))}
      {remaining > 0 && (
        <div
          style={{
            ...circleStyle,
            marginLeft: -size / 3,
            background: '#e9ecef',
            color: '#6c757d',
            fontSize: size * 0.45,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            zIndex: 0,
          }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};

export default AvatarGroup;
