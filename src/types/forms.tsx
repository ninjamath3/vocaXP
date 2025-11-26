export interface RegisterFormFielsType {
    email:string;
    username:string;
    password:string;
};

export interface FormsType {
    onSubmit:any;
    errors:any;
    isLoading:boolean;
    register:any;
    handleSubmit:any;
};

export interface LoginFormFielsType {
    username:string;
    password:string;
};

export interface ForgetPasswordFielsType {
    username:string;
    email:string;
};

export interface EnglishWord{
    englishWord:string;
}

export interface Message{
    object:string;
    content:string;
    email:string;
}