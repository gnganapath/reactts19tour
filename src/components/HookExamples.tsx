import {
  createContext,
  memo,
  Suspense,
  use,
  useActionState,
  useCallback,
  useContext,
  useDebugValue,
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useId,
  useImperativeHandle,
  useInsertionEffect,
  useLayoutEffect,
  useMemo,
  useOptimistic,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type FormEvent,
  type Ref,
  type ReactNode,
} from "react";
import { useFormStatus } from "react-dom";
import { HOOK_EXAMPLES, type HookId } from "./hookCatalog";

type HookExampleProps = {
  hookId: HookId;
};

function HookExample({ hookId }: HookExampleProps) {
  const lesson = HOOK_EXAMPLES.find((item) => item.id === hookId);

  if (!lesson) {
    return null;
  }

  return (
    <article className="lesson">
      <p className="eyebrow">React hooks / example</p>
      <h1>{lesson.name}</h1>
      <p className="lesson__summary">{lesson.description}</p>
      <div className="demo-card">
        <Demo hookId={hookId} />
      </div>
      <p className="lesson__tip">
        Try the controls, then inspect the component to see where this hook is
        used. Hooks must be called at the top level of a React component or
        custom hook.
      </p>
    </article>
  );
}

function Demo({ hookId }: HookExampleProps) {
  switch (hookId) {
    case "use":
      return <UseDemo />;
    case "use-state":
      return <StateDemo />;
    case "use-effect":
      return <EffectDemo />;
    case "use-context":
      return <ContextDemo />;
    case "use-reducer":
      return <ReducerDemo />;
    case "use-ref":
      return <RefDemo />;
    case "use-memo":
      return <MemoDemo />;
    case "use-callback":
      return <CallbackDemo />;
    case "use-id":
      return <IdDemo />;
    case "use-transition":
      return <TransitionDemo />;
    case "use-deferred-value":
      return <DeferredValueDemo />;
    case "use-layout-effect":
      return <LayoutEffectDemo />;
    case "use-imperative-handle":
      return <ImperativeHandleDemo />;
    case "use-insertion-effect":
      return <InsertionEffectDemo />;
    case "use-sync-external-store":
      return <ExternalStoreDemo />;
    case "use-optimistic":
      return <OptimisticDemo />;
    case "use-action-state":
      return <ActionStateDemo />;
    case "use-form-status":
      return <FormStatusDemo />;
    case "use-effect-event":
      return <EffectEventDemo />;
    case "use-debug-value":
      return <DebugValueDemo />;
  }
}

const greetingPromise = Promise.resolve("The promise resolved successfully.");

function UseDemo() {
  return (
    <Suspense fallback={<p role="status">Loading the promise…</p>}>
      <PromiseReader />
    </Suspense>
  );
}

function PromiseReader() {
  const greeting = use(greetingPromise);
  return (
    <DemoCopy
      title="Read a promise with use"
      description="use() reads a promise during render and lets Suspense show a fallback while it is pending."
    >
      <p role="status">{greeting}</p>
    </DemoCopy>
  );
}

function StateDemo() {
  const [count, setCount] = useState(0);
  return (
    <DemoCopy
      title="A click counter"
      description="The functional updater safely derives the next value from the previous state."
    >
      <div className="demo-row">
        <button className="button" onClick={() => setCount((value) => value - 1)}>
          −
        </button>
        <strong className="demo-value">{count}</strong>
        <button className="button" onClick={() => setCount((value) => value + 1)}>
          +
        </button>
        <button className="button button--quiet" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </DemoCopy>
  );
}

function EffectDemo() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <DemoCopy
      title="A one-second clock"
      description="The interval synchronizes with the browser. Cleanup clears it when this page unmounts."
    >
      <p className="demo-value">{seconds} seconds elapsed</p>
    </DemoCopy>
  );
}

const ThemeContext = createContext<{ theme: string; toggle: () => void } | null>(
  null,
);

function ContextDemo() {
  const [theme, setTheme] = useState("light");
  const value = useMemo(
    () => ({
      theme,
      toggle: () => setTheme((current) => (current === "light" ? "dark" : "light")),
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <ThemeCard />
    </ThemeContext.Provider>
  );
}

function ThemeCard() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("ThemeCard must be rendered inside ThemeContext.Provider.");
  }

  return (
    <DemoCopy
      title="A theme shared with a child"
      description="The deeply nested card reads the nearest provider without prop drilling."
    >
      <div className={`theme-preview theme-preview--${context.theme}`}>
        <span>Current theme: {context.theme}</span>
        <button className="button" onClick={context.toggle}>
          Toggle theme
        </button>
      </div>
    </DemoCopy>
  );
}

type TodoAction =
  | { type: "add"; text: string }
  | { type: "remove"; id: number };

type Todo = { id: number; text: string };

function todoReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "add":
      return [...todos, { id: Date.now(), text: action.text }];
    case "remove":
      return todos.filter((todo) => todo.id !== action.id);
  }
}

function ReducerDemo() {
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: 1, text: "Learn useReducer" },
  ]);
  const [text, setText] = useState("");

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: "add", text: trimmed });
    setText("");
  }

  return (
    <DemoCopy
      title="A reducer-powered task list"
      description="Actions describe what happened; the reducer decides the next state."
    >
      <form className="demo-row" onSubmit={addTodo}>
        <input
          aria-label="New task"
          className="text-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a task"
        />
        <button className="button" type="submit">Add</button>
      </form>
      <ul className="demo-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button
              className="text-button"
              onClick={() => dispatch({ type: "remove", id: todo.id })}
              aria-label={`Remove ${todo.text}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </DemoCopy>
  );
}

function RefDemo() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <DemoCopy
      title="Focus an input without state"
      description="A ref holds the DOM node so an event can focus it without storing the node in state."
    >
      <div className="demo-row">
        <input ref={inputRef} className="text-input" aria-label="Ref example input" />
        <button className="button" onClick={() => inputRef.current?.focus()}>
          Focus input
        </button>
      </div>
    </DemoCopy>
  );
}

function MemoDemo() {
  const [number, setNumber] = useState(20);
  const [theme, setTheme] = useState(false);
  const primeCount = useMemo(() => {
    let count = 0;
    for (let candidate = 2; candidate <= number * 1000; candidate += 1) {
      let isPrime = true;
      for (let divisor = 2; divisor * divisor <= candidate; divisor += 1) {
        if (candidate % divisor === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) count += 1;
    }
    return count;
  }, [number]);

  return (
    <DemoCopy
      title="Cache an expensive calculation"
      description="Change the input to recalculate. Toggling the theme re-renders without repeating the calculation."
    >
      <div className={`memo-preview${theme ? " memo-preview--highlight" : ""}`}>
        <label className="field-label">
          Calculate primes up to{" "}
          <input
            className="number-input"
            type="number"
            min="1"
            max="100"
            value={number}
            onChange={(event) =>
              setNumber(Math.min(100, Math.max(1, Number(event.target.value) || 1)))
            }
          />
        </label>
        <p>{primeCount} prime numbers</p>
        <button className="button button--quiet" onClick={() => setTheme((value) => !value)}>
          Toggle unrelated theme
        </button>
      </div>
    </DemoCopy>
  );
}

const CallbackButton = memo(function CallbackButton({
  onIncrement,
}: {
  onIncrement: () => void;
}) {
  return <button className="button" onClick={onIncrement}>Increment from child</button>;
});

function CallbackDemo() {
  const [count, setCount] = useState(0);
  const [parentRenders, setParentRenders] = useState(0);
  const increment = useCallback(() => setCount((value) => value + 1), []);

  return (
    <DemoCopy
      title="Keep a child callback stable"
      description="The memoized child receives the same callback identity across unrelated parent renders."
    >
      <div className="demo-row">
        <CallbackButton onIncrement={increment} />
        <button className="button button--quiet" onClick={() => setParentRenders((value) => value + 1)}>
          Re-render parent ({parentRenders})
        </button>
        <strong className="demo-value">{count}</strong>
      </div>
    </DemoCopy>
  );
}

function IdDemo() {
  const emailId = useId();
  const helpId = useId();
  return (
    <DemoCopy
      title="Accessible form labels"
      description="useId provides stable IDs for associating labels, inputs, and help text."
    >
      <label className="field-label" htmlFor={emailId}>Email address</label>
      <input
        className="text-input"
        id={emailId}
        type="email"
        aria-describedby={helpId}
        placeholder="you@example.com"
      />
      <small id={helpId} className="subtle">We will only use this for the example.</small>
    </DemoCopy>
  );
}

const searchableItems = Array.from({ length: 2500 }, (_, index) => `Example result ${index + 1}`);

function TransitionDemo() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const results = searchableItems.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );

  function updateQuery(value: string) {
    setInput(value);
    startTransition(() => setQuery(value));
  }

  return (
    <DemoCopy
      title="Keep typing responsive during a large update"
      description="The input updates urgently; the filtered result list is a transition."
    >
      <input
        className="text-input"
        value={input}
        onChange={(event) => updateQuery(event.target.value)}
        aria-label="Filter transition results"
        placeholder="Search 2,500 results"
      />
      <p className="subtle" role="status">{isPending ? "Updating results…" : `${results.length} results`}</p>
      <ul className="demo-list demo-list--scroll">
        {results.slice(0, 30).map((item) => <li key={item}>{item}</li>)}
      </ul>
    </DemoCopy>
  );
}

function DeferredValueDemo() {
  const [input, setInput] = useState("");
  const deferredInput = useDeferredValue(input);
  const isStale = input !== deferredInput;
  const results = searchableItems.filter((item) =>
    item.toLowerCase().includes(deferredInput.toLowerCase()),
  );

  return (
    <DemoCopy
      title="Defer a slow search"
      description="The field uses the latest value immediately while the result list can lag behind."
    >
      <input
        className="text-input"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        aria-label="Filter deferred results"
        placeholder="Search 2,500 results"
      />
      <p className="subtle" role="status">
        {isStale ? "Showing previous results…" : `${results.length} results`}
      </p>
      <ul className={`demo-list demo-list--scroll${isStale ? " is-stale" : ""}`}>
        {results.slice(0, 30).map((item) => <li key={item}>{item}</li>)}
      </ul>
    </DemoCopy>
  );
}

function LayoutEffectDemo() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    if (boxRef.current) setWidth(Math.round(boxRef.current.getBoundingClientRect().width));
  }, [wide]);

  return (
    <DemoCopy
      title="Measure before the browser paints"
      description="useLayoutEffect reads the updated element size before paint, preventing a visible measurement jump."
    >
      <div ref={boxRef} className={`measure-box${wide ? " measure-box--wide" : ""}`}>
        Measured width: {width}px
      </div>
      <button className="button" onClick={() => setWide((value) => !value)}>
        Change box width
      </button>
    </DemoCopy>
  );
}

type ImperativeInputHandle = {
  focus: () => void;
  clear: () => void;
};

function ImperativeTextInput({ ref }: { ref: Ref<ImperativeInputHandle> }) {
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => {
      if (inputRef.current) inputRef.current.value = "";
    },
  }), []);

  return <input ref={inputRef} className="text-input" aria-label="Imperative handle input" />;
}

function ImperativeHandleDemo() {
  const inputRef = useRef<ImperativeInputHandle>(null);
  return (
    <DemoCopy
      title="Expose only the methods a parent needs"
      description="The child keeps its DOM node private and exposes focus() and clear() through its ref."
    >
      <div className="demo-row">
        <ImperativeTextInput ref={inputRef} />
        <button className="button" onClick={() => inputRef.current?.focus()}>Focus</button>
        <button className="button button--quiet" onClick={() => inputRef.current?.clear()}>Clear</button>
      </div>
    </DemoCopy>
  );
}

function InsertionEffectDemo() {
  const [color, setColor] = useState("#6b5ce7");

  useInsertionEffect(() => {
    const style = document.createElement("style");
    style.dataset.hookDemo = "insertion-effect";
    style.textContent = `.insertion-preview { border-color: ${color}; color: ${color}; }`;
    document.head.appendChild(style);
    return () => style.remove();
  }, [color]);

  return (
    <DemoCopy
      title="Insert styles before layout effects"
      description="This hook is intended for CSS-in-JS library authors; ordinary app styling should use CSS."
    >
      <div className="insertion-preview">Style inserted with useInsertionEffect</div>
      <label className="field-label">
        Pick a style color{" "}
        <input type="color" value={color} onChange={(event) => setColor(event.target.value)} />
      </label>
    </DemoCopy>
  );
}

let externalCount = 0;
const externalStoreListeners = new Set<() => void>();

function subscribeToExternalCount(listener: () => void) {
  externalStoreListeners.add(listener);
  return () => externalStoreListeners.delete(listener);
}

function getExternalCount() {
  return externalCount;
}

function updateExternalCount() {
  externalCount += 1;
  externalStoreListeners.forEach((listener) => listener());
}

function ExternalStoreDemo() {
  const count = useSyncExternalStore(subscribeToExternalCount, getExternalCount, getExternalCount);
  return (
    <DemoCopy
      title="Subscribe to a value outside React"
      description="useSyncExternalStore subscribes to an external store and reads a consistent snapshot."
    >
      <div className="demo-row">
        <strong className="demo-value">External count: {count}</strong>
        <button className="button" onClick={updateExternalCount}>Update external store</button>
      </div>
    </DemoCopy>
  );
}

function OptimisticDemo() {
  const [messages, setMessages] = useState(["Saved message"]);
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (currentMessages, newMessage: string) => [...currentMessages, newMessage],
  );
  const [isPending, startTransition] = useTransition();

  function sendMessage() {
    const message = `Message ${messages.length + 1}`;
    startTransition(async () => {
      addOptimisticMessage(message);
      await new Promise((resolve) => window.setTimeout(resolve, 900));
      setMessages((currentMessages) => [...currentMessages, message]);
    });
  }

  return (
    <DemoCopy
      title="Show a message before the save finishes"
      description="The new row appears immediately, then becomes regular state when the simulated save completes."
    >
      <button className="button" disabled={isPending} onClick={sendMessage}>
        {isPending ? "Saving…" : "Send message"}
      </button>
      <ul className="demo-list">
        {optimisticMessages.map((message, index) => (
          <li className={index >= messages.length ? "is-optimistic" : ""} key={`${message}-${index}`}>
            {message}{index >= messages.length ? " (sending)" : ""}
          </li>
        ))}
      </ul>
    </DemoCopy>
  );
}

async function saveName(_previousName: string, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  await new Promise((resolve) => window.setTimeout(resolve, 700));
  return name ? `Saved: ${name}` : "Enter a name before saving.";
}

function ActionStateDemo() {
  const [message, formAction, isPending] = useActionState(saveName, "");
  return (
    <DemoCopy
      title="Manage an action's state"
      description="useActionState connects a form action to its latest result and pending state."
    >
      <form className="demo-row" action={formAction}>
        <input className="text-input" name="name" aria-label="Name to save" placeholder="Your name" />
        <button className="button" disabled={isPending}>
          {isPending ? "Saving…" : "Save"}
        </button>
      </form>
      <p className="subtle" role="status">{message || "The result will appear here."}</p>
    </DemoCopy>
  );
}

function PendingSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="button" disabled={pending}>
      {pending ? "Submitting…" : "Submit form"}
    </button>
  );
}

function FormStatusDemo() {
  async function submitForm(formData: FormData) {
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    const email = String(formData.get("email") ?? "");
    if (!email.trim()) throw new Error("An email address is required.");
  }

  return (
    <DemoCopy
      title="Read pending status inside a form"
      description="useFormStatus must be called by a component rendered inside the parent form."
    >
      <form className="demo-row" action={submitForm}>
        <input className="text-input" name="email" type="email" required aria-label="Email for form-status example" placeholder="you@example.com" />
        <PendingSubmitButton />
      </form>
    </DemoCopy>
  );
}

function EffectEventDemo() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Waiting for the next tick…");
  const onTick = useEffectEvent(() => {
    setMessage(`The interval saw the latest count: ${count}`);
  });

  useEffect(() => {
    const timer = window.setInterval(onTick, 1500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <DemoCopy
      title="Read the latest value without restarting an Effect"
      description="The interval stays set up once; its Effect Event sees the current count each time it runs."
    >
      <div className="demo-row">
        <button className="button" onClick={() => setCount((value) => value + 1)}>
          Count: {count}
        </button>
        <span role="status">{message}</span>
      </div>
    </DemoCopy>
  );
}

function useCounterWithDebugValue() {
  const [count, setCount] = useState(0);
  useDebugValue(`Counter value: ${count}`);
  return { count, increment: () => setCount((value) => value + 1) };
}

function DebugValueDemo() {
  const counter = useCounterWithDebugValue();
  return (
    <DemoCopy
      title="Add a label to a custom hook"
      description="useDebugValue appears in React DevTools for this custom hook; it does not render text into the page."
    >
      <div className="demo-row">
        <button className="button" onClick={counter.increment}>Increment custom counter</button>
        <strong className="demo-value">{counter.count}</strong>
        <span className="subtle">Inspect this component in React DevTools.</span>
      </div>
    </DemoCopy>
  );
}

function DemoCopy({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="hook-demo">
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="hook-demo__controls">{children}</div>
    </section>
  );
}

export default HookExample;
