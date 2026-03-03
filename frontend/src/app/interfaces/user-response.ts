export interface UserResponse {
    email: string;
    name1?: string;
    name2?: string;
    lastName1?: string;
    lastName2?: string;
    department?: string;
    position?: string;
    role: string;

}

/*
    email: EmailStr
    name_1: Optional[str] = Field(default=None, alias="name1")
    name_2: Optional[str] = Field(default=None, alias="name2")
    last_name_1: Optional[str] = Field(default=None, alias="lastName1")
    last_name_2: Optional[str] = Field(default=None, alias="lastName2")
    department: Optional[str] = None
    position: Optional[str] = None
    role: str = "user"
*/