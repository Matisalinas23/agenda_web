import type { IPayloadAuth } from "../../interfaces/auth.interface"
import type { ILoginUser, IRegisterUser, IUser } from "../../interfaces/user.interface" 
import api from "./axios"

const authUrl = import.meta.env.VITE_LOCAL_API_URL + "/auth"
const API_URL = import.meta.env.VITE_LOCAL_API_URL
const platform = import.meta.env.VITE_PLATFORM

export interface IRegister {
    user: IUser
    verificationToken: string
}

export const registerHttp = async (registerValues: IRegisterUser): Promise<IUser> => {
    try {
        const res = await api.post(`${authUrl}/register`, registerValues)
        return res.data
    } catch (error) {
        console.error(error)
        throw error
    }
}

export const loginHttp = async (loginValues: ILoginUser): Promise<string> => {
    try {
        const res = await api.post(`${authUrl}/login`, loginValues)
        return res.data
    } catch (error) {
        console.error(error)
        throw error
    }
}

export const authMeHttp = async (): Promise<IPayloadAuth> => {
    try {
        const res = await api.get(`${authUrl}/me`);
        return res.data;
    } catch (error) {
        console.error(error)
        throw error
    }
}

export const verifyAccountHttp = async (verificationToken: string): Promise<string> => {
    try {
        const res = await api.post(`${API_URL}/auth/verify-email?token=${verificationToken}`);        
        return res.data.message;
    } catch (error) {
        console.error(error.message, `\n\n${error.response.data.message}`)
        throw error
    }
}

export const getGoogleAuthUrlHttp = async (): Promise<{ url: string }> => {
    try {
        const res = await api.get(`${authUrl}/google`);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const resetPasswordHttp = async (token: string, newPassword: string) => {
    try {
        const response = await api.post(`${authUrl}/reset-password`, { token, newPassword })
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export interface ISession {
    id: string;
    ipAddress: string | null;
    userAgent: string | null;
    createdAt: string;
    updatedAt: string;
}

export const getSessionsHttp = async (): Promise<ISession[]> => {
    try {
        const res = await api.get(`${authUrl}/sessions`);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const revokeSessionHttp = async (sessionId: string) => {
    try {
        const res = await api.delete(`${authUrl}/sessions/${sessionId}`);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const logoutHttp = async () => {
    try {
        const res = await api.post(`${authUrl}/logout`);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const requestAccountDeletionHttp = async (password?: string) => {
    try {
        const res = await api.post(`${authUrl}/request-deletion`, { password });
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const reactivateAccountHttp = async (token: string) => {
    try {
        const res = await api.post(`${authUrl}/reactivate`, { token });
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const forgotPasswordHttp = async (email: string) => {
    try {
        const res = await api.post(`${authUrl}/forgot-password`, { email, platform });
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};


