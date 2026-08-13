# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
************************************************************************************************************************************************
use of reduxjs-toolkit react-redux to share data b/w components in react app:
*****************************************************************************

npm install @reduxjs/toolkit react-redux

src/
 ├── store/
 │    └── userSlice.js
 ├── store.js
 ├── Header.jsx
 ├── Profile.jsx
 └── App.jsx

userSlice.js
------------
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "Ganapathi",
  email: "ganapathi@gmail.com",
  age: 40
};

const userSlice = createSlice({
  name: "user",

  initialState,

  reducers: {
    updateName: (state, action) => {
      state.name = action.payload;
    },

    updateEmail: (state, action) => {
      state.email = action.payload;
    }
  }
});

export const { updateName, updateEmail } = userSlice.actions;

export default userSlice.reducer;

store.js
-------
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./store/userSlice";

const store = configureStore({
  reducer: {
    user: userReducer
  }
});

export default store;

main.tsx:
--------
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import App from "./App";
import store from "./store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

header.tsx:
-----------
import { useSelector } from "react-redux";

function Header() {
  const userName = useSelector((state) => state.user.name);

  return (
    <header>
      Welcome, {userName}
    </header>
  );
}

export default Header;

update the central store

Profile.tsx
------------
import { useDispatch } from "react-redux";
import { updateName } from "./store/userSlice";

function Profile() {
  const dispatch = useDispatch();

  const changeName = () => {
    dispatch(updateName("Alice"));
  };

  return (
    <div>
      <h2>Profile</h2>

      <button onClick={changeName}>
        Change Name
      </button>
    </div>
  );
}

export default Profile;