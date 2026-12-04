import { useState, useEffect, useCallback } from "react";

type StorageType = "localStorage" | "sessionStorage";

export function useSessionStorage(key: string, initialValue: unknown) {
	return useStorage(key, initialValue, "sessionStorage");
}

export function useLocalStorage(key: string, initialValue: unknown) {
	return useStorage(key, initialValue, "localStorage");
}

function getStorage(type: StorageType): Storage | null {
	if (typeof window === "undefined") return null;
	return window[type];
}

function useStorage(key: string, initialValue: any, storageType: StorageType) {
	const [value, setValue] = useState<any>(() =>
		typeof initialValue === "function" ? (initialValue as () => unknown)() : initialValue
	);

	// Read the saved value after mount so server and client first render match
	useEffect(() => {
		const storage = getStorage(storageType);
		const savedValue = storage?.getItem(key);
		if (savedValue) setValue(JSON.parse(savedValue));
	}, [key, storageType]);

	useEffect(() => {
		const storage = getStorage(storageType);
		if (!storage) return;
		if (!value) storage.removeItem(key);
		storage.setItem(key, JSON.stringify(value));
	}, [value, key, storageType]);

	const remove = useCallback(() => {
		setValue(undefined);
	}, []);

	return [value, setValue, remove];
}
