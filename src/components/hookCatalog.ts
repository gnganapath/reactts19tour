export const HOOK_EXAMPLES = [
  { id: "use-state", name: "useState", description: "State that updates the UI" },
  { id: "use-effect", name: "useEffect", description: "Sync with an external system" },
  { id: "use-context", name: "useContext", description: "Share values through a tree" },
  { id: "use-reducer", name: "useReducer", description: "Manage state with actions" },
  { id: "use-ref", name: "useRef", description: "Keep a value or DOM reference" },
  { id: "use-memo", name: "useMemo", description: "Cache an expensive calculation" },
  { id: "use-callback", name: "useCallback", description: "Cache a function reference" },
  { id: "use-id", name: "useId", description: "Create stable accessibility IDs" },
  { id: "use-transition", name: "useTransition", description: "Mark updates as non-urgent" },
  { id: "use-deferred-value", name: "useDeferredValue", description: "Defer expensive UI updates" },
  { id: "use-layout-effect", name: "useLayoutEffect", description: "Measure before browser paint" },
  { id: "use-imperative-handle", name: "useImperativeHandle", description: "Expose a small ref API" },
  { id: "use-insertion-effect", name: "useInsertionEffect", description: "Insert styles before layout effects" },
  { id: "use-sync-external-store", name: "useSyncExternalStore", description: "Subscribe to an external store" },
  { id: "use-optimistic", name: "useOptimistic", description: "Show optimistic UI while saving" },
  { id: "use-action-state", name: "useActionState", description: "Track a form action result" },
  { id: "use-form-status", name: "useFormStatus", description: "Read the parent form's status" },
  { id: "use-effect-event", name: "useEffectEvent", description: "Read latest values from an Effect" },
  { id: "use-debug-value", name: "useDebugValue", description: "Label a custom hook in DevTools" },
  { id: "use", name: "use", description: "Read a promise or context" },
] as const;

export type HookId = (typeof HOOK_EXAMPLES)[number]["id"];
