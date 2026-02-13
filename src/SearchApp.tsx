import React, {useState} from 'react';
import type { User } from './types';
import UserCard from './UserCard';

const INITIAL_DATA: User[] = [
    { name: 'John Doe', email: 'john.doe@example.com', age: 25 },
    { name: 'Maira Suleimenova', email: 'mairasuleimen@icloud.com', age: 19 },
    { name: 'Aigerim Kalybekova', email: 'aigerimkalybekova@gmail.com', age: 20 },
    { name: 'Boris Dzuba', email: 'borisdzuba@gmail.com', age: 21 },
    { name: 'Diana Galyazova', email: 'dianagalyazova@gmail.com', age: 22 },
];

const SearchApp = () => {
    const [users] = useState<User[]>(INITIAL_DATA);
    const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
    const [searchTerm, setSearchTerm] = useState<string>("");

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        const term = event.target.value;
        setSearchTerm(term);
        const filtered = users.filter((u) =>
            u.name.toLowerCase().includes(term.toLowerCase())
        );
        setFilteredUsers(filtered);
    };

    const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
        setSearchTerm("");
        setFilteredUsers(users);
    };
    return (
        <div>
            <input 
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder = 'Search by name...'
                />
                <button onClick={handleClear}>Clear</button>

                {filteredUsers.length === 0 ? (
                <p>No results found</p>
                ) : (
                    filteredUsers.map((user, index) => (
                        <UserCard key={index} user={user}>
                            <p>Status: Active Member </p>
                        </UserCard>
                    ))
                )}
            </div>
    );
};

export default SearchApp;
                