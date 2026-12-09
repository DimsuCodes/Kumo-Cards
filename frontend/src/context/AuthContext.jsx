import { createContext, useState, useContext } from 'react';

//1. Making the backpack
const AuthContext = createContext();

//2.. The provider which holds the token and shares it with each page.
export function AuthProvider({ children }) {
    //starting with the token thats already save so when refreshing it doesnt log user out
    const [token, setToken] = useState(localStorage.getItem('kumoToken'));

    // log in: thios save the token in the browser and the state.
    function login(newToken) {
        localStorage.setItem('kumoToken', newToken);
        setToken(newToken);
    }

    //log out: removes the token
    function logout() {
        localStorage.removeItem('kumoToken');
        setToken(null);
    }
        return (
            <AuthContext.Provider value={{ token, login, logout }}>
                {children}
            </AuthContext.Provider>
        ); 
    }

    //3. The custom hook: any page can call useAuth() to open the backpack
    export function useAuth() {
        return useContext(AuthContext);
    }

/* AuthContext keeps the token in one place. AuthProvider wraps the whole app, so every page can use useAuth() 
 to get the token, log in or log out the user. Also saving the token in localStorage so when the page 
 is refreshed the page keeps the user logged in. */