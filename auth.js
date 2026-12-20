
import { supabase } from './supabase.js';

// Entrar na conta
export async function login(email, password) {
    const { data, error } =
        await supabase.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        throw new Error(
            'Não foi possível entrar. Verifique suas credenciais.'
        );
    }

    return data.user;
}

// Consultar usuário autenticado
export async function getCurrentUser() {
    const { data, error } =
        await supabase.auth.getUser();

    if (error) {
        return null;
    }

    return data.user;
}

// Carregar perfil do jogador
export async function getProfile() {
    const user = await getCurrentUser();

    if (!user) {
        return null;
    }

    const { data, error } = await supabase
        .from('profiles')
        .select(
            'id, username, display_name, level, xp, free_points, room_tickets, games_played, games_won'
        )
        .eq('id', user.id)
        .single();

    if (error) {
        throw new Error(
            'Não foi possível carregar o perfil.'
        );
    }

    return data;
}

// Sair da conta
export async function logout() {
    const { error } =
        await supabase.auth.signOut();

    if (error) {
        throw new Error(
            'Não foi possível sair da conta.'
        );
    }
}

// Monitorar alterações na autenticação
export function monitorAuth(callback) {
    return supabase.auth.onAuthStateChange(
        (event, session) => {
            callback(event, session);
        }
    );
}

console.log('TRICKS PLAY - Autenticação carregada');

export async function register(
    email,
    password,
    username,
    displayName
) {

    const normalizedUsername =
        username.trim().toLowerCase();

    const normalizedName =
        displayName.trim();

    if (!/^[a-z0-9_]{3,20}$/.test(normalizedUsername)) {
        throw new Error(
            'Nome de usuário inválido.'
        );
    }

    if (
        normalizedName.length < 2 ||
        normalizedName.length > 50
    ) {
        throw new Error(
            'Nome de exibição inválido.'
        );
    }

    if (password.length < 12) {
        throw new Error(
            'A senha precisa ter pelo menos 12 caracteres.'
        );
    }

    const { data, error } =
        await supabase.auth.signUp({

            email: email.trim(),
            password: password,

            options: {

                data: {
                    username: normalizedUsername,
                    display_name: normalizedName
                },

                emailRedirectTo: new URL(
                    './login.html',
                    window.location.href
                ).href

            }

        });

    if (error) {

        if (error.code === 'signup_disabled') {
            throw new Error(
                'Os cadastros estão temporariamente desativados.'
            );
        }

        if (
            error.status === 429 ||
            error.code === 'over_email_send_rate_limit'
        ) {
            throw new Error(
                'Limite de tentativas atingido. Tente novamente mais tarde.'
            );
        }

        if (error.code === 'weak_password') {
            throw new Error(
                'Escolha uma senha mais segura.'
            );
        }

        throw new Error(
            'Não foi possível concluir o cadastro. Verifique os dados ou tente novamente mais tarde.'
        );

    }

    return data;

}
