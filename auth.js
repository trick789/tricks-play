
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
