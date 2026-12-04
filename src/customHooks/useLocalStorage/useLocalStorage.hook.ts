import { useEffect, useState } from "react";

function getInitialValue(initialValue: unknown) {
	return initialValue instanceof Function ? initialValue() : initialValue;
}

export default function useLocalStorage(key: string, initialValue: unknown) {
	const [value, setValue] = useState(() => getInitialValue(initialValue));

	// Read the saved value after mount so server and client first render match
	useEffect(() => {
		const saved = localStorage.getItem(key);
		if (saved) setValue(JSON.parse(saved));
	}, [key]);

	useEffect(() => {
		localStorage.setItem(key, JSON.stringify(value));
	}, [key, value]);

	return [value, setValue];
}
