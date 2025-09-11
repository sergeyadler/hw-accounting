export const base_url = "https://webaccounting.herokuapp.com";

export const createToken = (login: string, password: string) => {
    return `Basic ${btoa(`${login}:${password}`)}`;
}

export enum UpdateMode {
    DEFAULT,
    EDIT_PROFILE,
    CHANGE_PASSWORD
}