import React from 'react';
import type { User } from './types';

interface UserCardProps {
    user: User;
    isActive?: boolean;
    children: React.ReactNode;
}

const UserCard = ({
    user,
    isActive = true,
    children
}: UserCardProps): React.ReactElement => {
    return (
        <div style={{ opacity: isActive ? 1 : 0.5, border: '1px solid #ccc', margin:'10px', padding:'10px' }}>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <p>Age: {user.age}</p>
        <div className="bio-section">
            {children}
        </div>
    </div>
    );
};

export default UserCard;