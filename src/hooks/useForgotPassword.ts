import { useState } from 'react';
import { forgotPasswordHttp } from '../data/http/auth';

export const useForgotPassword = () => {
    const [isSendingEmail, setIsSendingEmail] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const sendForgotPasswordEmail = async (email: string) => {
        setIsSendingEmail(true);
        setError(null);

        try {
            const data = await forgotPasswordHttp(email);
            console.log("DATA: ", data)
            setIsSendingEmail(false);
            return { success: true, data };
        } catch (err: any) {
            setIsSendingEmail(false);
            const errorMessage = err.response?.data?.message || 'Error desconocido';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        }
    };

    return {
        sendForgotPasswordEmail,
        isSendingEmail,
        error
    };
};
