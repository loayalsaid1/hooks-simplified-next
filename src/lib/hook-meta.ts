export interface HookMeta {
	videoLink: string;
	isCustomHook: boolean;
	documentation?: string;
	hookBlogArticle?: string;
}

export const hookMeta: Record<string, HookMeta> = {
	useContext: {
		videoLink: "https://www.youtube.com/watch?v=5LrDIWkK_Bc",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useContext',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2020-06/use-context/',
	},
	useRef: {
		videoLink: "https://www.youtube.com/watch?v=t2ypzz6gJm0",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useRef',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2020-05/use-ref/',
	},
	useMemo: {
		videoLink: "https://www.youtube.com/watch?v=THL1OPn72vo",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useMemo',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2020-05/memoization-in-react/#usememo',
	},
	useCallback: {
		videoLink: "https://www.youtube.com/watch?v=_AyFP5s69N4",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useCallback',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2020-05/memoization-in-react/#usecallback',
	},
	useReducer: {
		videoLink: "https://www.youtube.com/watch?v=kK_Wqx3RnHk",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useReducer',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2020-06/use-reducer/',
	},
	useTransition: {
		videoLink: "https://www.youtube.com/watch?v=N5R6NL3UE7I",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useTransition',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2022-04/use-transition/',
	},
	useDeferredValue: {
		videoLink: "https://www.youtube.com/watch?v=jCGMedd6IWA",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useDeferredValue',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2022-05/use-deferred-value/',
	},
	useLayoutEffect: {
		videoLink: "https://www.youtube.com/watch?v=wU57kvYOxT4",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useLayoutEffect',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2020-07/use-layout-effect/',
	},
	useDebugValue: {
		videoLink: "https://www.youtube.com/watch?v=pTF86K8JZBQ",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useDebugValue',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2021-11/use-debug-value/',
	},
	useImperativeHandle: {
		videoLink: "https://www.youtube.com/watch?v=zpEyAOkytkU",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useImperativeHandle',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2022-06/use-imperative-handle/',
	},
	useId: {
		videoLink: "https://www.youtube.com/watch?v=_vwCKV7f_eA",
		isCustomHook: false,
		documentation: 'https://react.dev/reference/react/useId',
		hookBlogArticle: 'https://blog.webdevsimplified.com/2022-06/use-id/',
	},

	useLocalStorage: {
		videoLink: "https://www.youtube.com/watch?v=6ThXsUwLWvc",
		isCustomHook: true,
	},
	useUpdateLogger: {
		videoLink: "https://www.youtube.com/watch?v=6ThXsUwLWvc",
		isCustomHook: true,
	},
	useToggle: {
		videoLink: "https://www.youtube.com/watch?v=0c6znExIqRw",
		isCustomHook: true,
	},
	useTimeout: {
		videoLink: "https://www.youtube.com/watch?v=0c6znExIqRw",
		isCustomHook: true,
	},
	useDebounce: {
		videoLink: "https://www.youtube.com/watch?v=0c6znExIqRw",
		isCustomHook: true,
	},
	useUpdateEffect: {
		videoLink: "https://www.youtube.com/watch?v=0c6znExIqRw",
		isCustomHook: true,
	},
	useArray: {
		videoLink: "https://www.youtube.com/watch?v=0c6znExIqRw",
		isCustomHook: true,
	},
	usePrevious: {
		videoLink: "https://www.youtube.com/watch?v=vrIxu-kfAUo",
		isCustomHook: true,
	},
	useStateWithHistory: {
		videoLink: "https://www.youtube.com/watch?v=vrIxu-kfAUo",
		isCustomHook: true,
	},
	useStorage: {
		videoLink: "https://www.youtube.com/watch?v=vrIxu-kfAUo",
		isCustomHook: true,
	},
	useAsync: {
		videoLink: "https://www.youtube.com/watch?v=vrIxu-kfAUo",
		isCustomHook: true,
	},
	useFetch: {
		videoLink: "https://www.youtube.com/watch?v=vrIxu-kfAUo",
		isCustomHook: true,
	},
	useScript: {
		videoLink: "https://www.youtube.com/watch?v=Ix_xeCuS4XA",
		isCustomHook: true,
	},
}

export const hookNames = Object.keys(hookMeta);
export const reactHookNames = hookNames.filter((name) => !hookMeta[name].isCustomHook);
export const customHookNames = hookNames.filter((name) => hookMeta[name].isCustomHook);
