"use client";

import type { ComponentType } from "react";
import { hookMeta, type HookMeta } from "./hook-meta";

import useContextMain from "@/useContext/Main";
import useRefMain from "@/useRef/Main";
import useMemoMain from "@/useMemo/Main";
import useCallbackMain from "@/useCallback/Main";
import useReducerMain from "@/useReducer/Main";
import useTransitionMain from "@/useTransition/Main";
import useDeferredValueMain from "@/useDeferredValue/Main";
import useLayoutEffectMain from "@/useLayoutEffect/Main";
import useDebugValueMain from "@/useDebugValue/Main";
import useImperativeHandleMain from "@/useImperativeHandle/Main";
import useIdMain from "@/useId/Main";

import useLocalStorageMain from "@/customHooks/useLocalStorage/Main";
import useUpdateLoggerMain from "@/customHooks/useUpdateLogger/Main";
import useToggleMain from "@/customHooks/useToggle/Main";
import useTimeoutMain from "@/customHooks/useTimeout/Main";
import useDebounceMain from "@/customHooks/useDebounce/Main";
import useUpdateEffectMain from "@/customHooks/useUpdateEffect/Main";
import useArrayMain from "@/customHooks/useArray/Main";
import usePreviousMain from "@/customHooks/usePrevious/Main";
import useStateWithHistoryMain from "@/customHooks/useStateWithHistory/Main";
import useStorageMain from "@/customHooks/useStorage/Main";
import useAsyncMain from "@/customHooks/useAsync/Main";
import useFetchMain from "@/customHooks/useFetch/Main";
import useScriptMain from "@/customHooks/useScript/Main";

const mains: Record<string, ComponentType> = {
	useContext: useContextMain,
	useRef: useRefMain,
	useMemo: useMemoMain,
	useCallback: useCallbackMain,
	useReducer: useReducerMain,
	useTransition: useTransitionMain,
	useDeferredValue: useDeferredValueMain,
	useLayoutEffect: useLayoutEffectMain,
	useDebugValue: useDebugValueMain,
	useImperativeHandle: useImperativeHandleMain,
	useId: useIdMain,

	useLocalStorage: useLocalStorageMain,
	useUpdateLogger: useUpdateLoggerMain,
	useToggle: useToggleMain,
	useTimeout: useTimeoutMain,
	useDebounce: useDebounceMain,
	useUpdateEffect: useUpdateEffectMain,
	useArray: useArrayMain,
	usePrevious: usePreviousMain,
	useStateWithHistory: useStateWithHistoryMain,
	useStorage: useStorageMain,
	useAsync: useAsyncMain,
	useFetch: useFetchMain,
	useScript: useScriptMain,
};

export interface HookEntry extends HookMeta {
	main: ComponentType;
}

export const hooks: Record<string, HookEntry> = Object.fromEntries(
	Object.entries(hookMeta).map(([name, meta]) => [name, { ...meta, main: mains[name] }])
);
