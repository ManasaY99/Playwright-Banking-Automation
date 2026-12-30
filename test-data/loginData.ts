const username = process.env.PARABANK_USERNAME;
const password = process.env.PARABANK_PASSWORD;

if (!username || !password) {
    throw new Error('ParaBank credentials are missing. Check your .env file.');
}

export const loginData = {
    validUser: {
        username,
        password
    },

    invalidUser: {
        username: 'invalid_user',
        password: 'wrong_password'
    }
};