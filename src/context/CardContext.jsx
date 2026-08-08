"use client";

import { createContext, useContext, useState } from "react";

const CardContext = createContext(null);

export function CardProvider({ children }) {
    const [count, setCount] = useState([]);
    console.log(count);

    const incrementCount = (user) => {
        setCount([...count, user]);
    };

    const decrementCount = (user) => {
        setCount(count.filter((u) => u.id !== user.id));
    }

    return (
        <CardContext.Provider value={{ count, incrementCount, decrementCount }}>
            {children}
        </CardContext.Provider>
    );
}

export function useCardContext() {
    const context = useContext(CardContext);

    if (!context) {
        throw new Error("useCardContext must be used within a CardProvider");
    }

    return context;
}
