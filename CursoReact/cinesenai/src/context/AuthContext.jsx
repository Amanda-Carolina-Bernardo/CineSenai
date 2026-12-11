import { createContext, useContext, useState } from "react";

// 1. Criar o contexto
const AuthContext = createContext();

//2. Criar um Provider(quem fornece alguma coisa, uma funcao que entrega essa cx q tem os vl dentro)
export const AuthProvider = ({children}) => {

    //Dados do usuario, funcao de login, funcao de logout
    const salvo = localStorage.getItem('user'); //localStorage--local q o site guarda informacao do meu pc, tipo quando fecho o pc e quando abro, tá la. getItem pego os dados salvo p usar
    const [user, setUser] = useState(salvo ? JSON.parse(salvo) : null);// se fiz login ou n, trato aqui. (pego o q ta na maquina e tiro do jason se náo tiver nada é nulo)

    const login = (dados) => {
        const usuario = {nome: dados.nome, cargo: dados.cargo}; // aqui os dados que quero guardar do usuario, poderia ser fotos, e-mail, nese caso so o cargo e o nome
        localStorage.setItem('token', dados.token)// la em cima getItem, eu peguei e aqui em setItem eu guardei
        localStorage.setItem('user', JSON.stringify(usuario))

        setUser(usuario)
    }

    const logout = () => {
        localStorage.clear();
        setUser(null);
    }

    //aqui é o que dentro desse bloco de codigo eu quero entregar
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
        {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext (AuthContext)