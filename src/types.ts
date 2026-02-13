export interface User {
    name: string;
    email: string;
    age: number;
}

export type Skilllevel = 'Beginner' | 'Intermediate' | 'Expert';

export interface Skill {
    id: number;
    name: string;
    level: Skilllevel;
}
