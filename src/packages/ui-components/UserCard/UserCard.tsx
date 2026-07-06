import React from 'react';
import type { User } from '../../domain/user/types';

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
  // Get user initials for avatar
  const initials = user.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="user-card" data-testid={`user-card-${user.id}`}>
      <div>
        <div className="user-avatar-placeholder">
          {initials}
        </div>
        <h3 className="user-name">{user.name}</h3>
        <p className="user-username">@{user.username}</p>
        
        <div className="user-info-section">
          <div className="info-item">
            <span>✉️</span>
            <span>{user.email}</span>
          </div>
          <div className="info-item">
            <span>📞</span>
            <span>{user.phone}</span>
          </div>
          <div className="info-item">
            <span>🌐</span>
            <a 
              href={`https://${user.website}`} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}
              onClick={(e) => e.stopPropagation()}
            >
              {user.website}
            </a>
          </div>
          <div className="info-item">
            <span>📍</span>
            <span>
              {user.address.suite}, {user.address.street}, {user.address.city}
            </span>
          </div>
        </div>
      </div>
      
      <div className="user-company-card">
        <div className="company-name">🏢 {user.company.name}</div>
        <div className="company-phrase">"{user.company.catchPhrase}"</div>
      </div>
    </div>
  );
};
