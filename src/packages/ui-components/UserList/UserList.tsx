import React from 'react';
import type { User } from '../../domain/user/types';
import { UserCard } from '../UserCard/UserCard';

interface UserListProps {
  users: User[];
}

export const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <div className="users-grid" data-testid="users-list">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};
