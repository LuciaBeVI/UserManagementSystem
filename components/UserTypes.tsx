export type User ={
    id: string;
    name: string;
    email: string;
    department: string;
}

export const initialUseState: Omit<User, "id"> ={
    name: "",
    email: "",
    department: "IT"
}