export const HOOK_EXAMPLES = [
  { id: "use-state", name: "useState", description: "State that updates the UI", introduced: "React 16.8 (2019)" },
  { id: "use-effect", name: "useEffect", description: "Sync with an external system", introduced: "React 16.8 (2019)" },
  { id: "use-context", name: "useContext", description: "Share values through a tree", introduced: "React 16.8 (2019)" },
  { id: "use-reducer", name: "useReducer", description: "Manage state with actions", introduced: "React 16.8 (2019)" },
  { id: "use-ref", name: "useRef", description: "Keep a value or DOM reference", introduced: "React 16.8 (2019)" },
  { id: "use-memo", name: "useMemo", description: "Cache an expensive calculation", introduced: "React 16.8 (2019)" },
  { id: "use-callback", name: "useCallback", description: "Cache a function reference", introduced: "React 16.8 (2019)" },
  { id: "use-id", name: "useId", description: "Create stable accessibility IDs", introduced: "React 18 (2022)" },
  { id: "use-transition", name: "useTransition", description: "Mark updates as non-urgent", introduced: "React 18 (2022)" },
  { id: "use-deferred-value", name: "useDeferredValue", description: "Defer expensive UI updates", introduced: "React 18 (2022)" },
  { id: "use-layout-effect", name: "useLayoutEffect", description: "Measure before browser paint", introduced: "React 16.8 (2019)" },
  { id: "use-imperative-handle", name: "useImperativeHandle", description: "Expose a small ref API", introduced: "React 16.8 (2019)" },
  { id: "use-insertion-effect", name: "useInsertionEffect", description: "Insert styles before layout effects", introduced: "React 18 (2022)" },
  { id: "use-sync-external-store", name: "useSyncExternalStore", description: "Subscribe to an external store", introduced: "React 18 (2022)" },
  { id: "use-optimistic", name: "useOptimistic", description: "Show optimistic UI while saving", introduced: "React 19 (2024)" },
  { id: "use-action-state", name: "useActionState", description: "Track a form action result", introduced: "React 19 (2024)" },
  { id: "use-form-status", name: "useFormStatus", description: "Read the parent form's status", introduced: "React DOM 19 (2024)" },
  { id: "use-effect-event", name: "useEffectEvent", description: "Read latest values from an Effect", introduced: "React 19.2 (2025)" },
  { id: "use-debug-value", name: "useDebugValue", description: "Label a custom hook in DevTools", introduced: "React 16.8 (2019)" },
  { id: "use", name: "use", description: "Read a promise or context", introduced: "React 19 (2024)" },
] as const;

export type HookId = (typeof HOOK_EXAMPLES)[number]["id"];
