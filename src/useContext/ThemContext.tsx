import React, { useContext, useState } from 'react';


export const ThemeContext = React.createContext<boolean>(true);
export const ThemeUpdaterContext = React.createContext<() => void>(() => {});

export function useTheme(): [boolean, () => void] {
	return [useContext(ThemeContext), useContext(ThemeUpdaterContext)];
}

export function ThemeProvide({ children }: { children?: React.ReactNode }) {
	const [isDark, setIsDark] = useState(true);

	const toggleTheme = () => {
		setIsDark(currentValue => !currentValue );
	}

	return (
		<ThemeContext.Provider value={isDark}>
			<ThemeUpdaterContext.Provider value={toggleTheme}>
				{ children }
			</ThemeUpdaterContext.Provider>
		</ThemeContext.Provider>
	)
}
