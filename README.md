# Higher-Order Components (HOC) in React — `withLoadingIndicator` Demo (Arrow Functions)

This project demonstrates how to use a **Higher-Order Component (HOC)** in React to add a reusable **loading spinner** to *any* component without duplicating logic.

All components and the HOC are written using **arrow functions** and bundled with **Vite** for fast development.

---

## 🔹 What is an HOC?

A **Higher-Order Component** is a function that takes a component as input and returns a new component with **enhanced behavior**.

👉 Definition:
```js
const withSomething = (WrappedComponent) => {
  return (props) => {
    // add logic here
    return <WrappedComponent {...props} />;
  };
};
```

👉 Think of it like a **wrapper**:  
- You pass a component into the HOC.  
- The HOC adds extra logic or UI.  
- It returns a new component that you can use anywhere.  

---

## 🔹 Visual Diagram

```
┌─────────────────────┐
│   Original Component │   e.g., UserList
└───────────┬─────────┘
            │ passed into
            ▼
┌─────────────────────┐
│  Higher-Order        │   e.g., withLoadingIndicator
│  Component (HOC)     │
└───────────┬─────────┘
            │ returns
            ▼
┌─────────────────────┐
│ Enhanced Component   │   e.g., UserListWithLoading
│ (with new behavior)  │   -> shows spinner if loading
└─────────────────────┘
```

So the flow is: **Component → HOC → Enhanced Component**.

---

## 🔹 Why use HOCs?

✅ **Code reuse** — avoid duplicating logic across multiple components.  
✅ **Separation of concerns** — keeps components focused on their main purpose.  
✅ **Consistency** — same behavior (like spinners, authentication checks, logging) can be applied everywhere.  
✅ **Composability** — you can stack multiple HOCs for multiple behaviors.  

---

## 🔹 Our Example: `withLoadingIndicator`

Instead of writing loading-spinner logic in every component (`UserList`, `ProductTable`, `Orders`), we use an HOC:

```jsx
// HOC (arrow function)
const withLoadingIndicator = (WrappedComponent) => (props) => {
  const { isLoading, loaderText = "Loading...", ...rest } = props;

  return isLoading ? (
    <div className="spinner" role="status" aria-live="polite" aria-busy="true">
      <div className="spinner__ring" />
      <div>{loaderText}</div>
    </div>
  ) : (
    <WrappedComponent {...rest} />
  );
};
```

- Accepts an `isLoading` prop.  
- If `true` → renders a spinner.  
- If `false` → renders the actual component UI.  
- Accepts optional `loaderText` to customize messages (e.g., "Loading users...").  

---

## 🔹 Components in this demo

### `UserList`
```jsx
const UserList = ({ users }) => (
  <ul>
    {users.map((u) => <li key={u.id}>{u.name}</li>)}
  </ul>
);
```

### `ProductTable`
```jsx
const ProductTable = ({ products }) => (
  <table> ... </table>
);
```

### `Orders`
```jsx
const Orders = ({ orders }) => (
  <ol> ... </ol>
);
```

Each one is wrapped with the HOC:

```jsx
export const UserListWithLoading = withLoadingIndicator(UserList);
export const ProductTableWithLoading = withLoadingIndicator(ProductTable);
export const OrdersWithLoading = withLoadingIndicator(Orders);
```

---

## 🔹 Demo Flow

1. Initially → All three show spinners with contextual text:  
   - "Loading users..."  
   - "Loading products..."  
   - "Loading orders..."  

2. After mock API calls resolve → The actual component content is shown.

---

## 🚀 Run locally

```bash
npm i
npm run dev
```

Then open the URL printed in your terminal (typically [http://localhost:5173](http://localhost:5173)).

---

## 🔹 When to use HOCs in real projects?

- **Loading states** → Spinners, skeletons, placeholders  
- **Auth checks** → Redirect to login if not authenticated  
- **Analytics/logging** → Track renders or clicks across many components  
- **Error boundaries** → Catch and display fallback UI  
- **Feature toggles** → Enable/disable components based on flags  

---

## ♿ Accessibility Notes

- Spinner uses `role="status"` and `aria-busy="true"` for screen readers.  
- `aria-live="polite"` ensures updates are announced without disrupting the user.  

---

## 📂 Project Structure

```
with-loading-hoc-vite-arrow/
├── src/
│   ├── App.jsx               # Demo usage
│   ├── api/mock.js           # Mock async data fetchers
│   ├── components/index.jsx  # UserList, ProductTable, Orders
│   ├── withLoadingIndicator.jsx # The HOC
│   ├── Wrapped.jsx           # Components wrapped with HOC
│   ├── index.css             # Styles + spinner
│   ├── main.jsx              # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🧠 Key Takeaway

> **HOCs let you enhance components with reusable logic without modifying them directly.**  
In this project, we added a **loading spinner** behavior that can be applied to **any component** with just one line of wrapping.
---

## 🗺️ Visual: How an HOC wraps a component

### ASCII Diagram
```
          +-----------------------+
          |   Your Component      |
          |   (e.g., UserList)    |
          +-----------+-----------+
                      |
                      |  passed into
                      v
          +-------------------------------+
          |    withLoadingIndicator HOC   |
          |  - checks props.isLoading     |
          |  - returns Spinner OR         |
          |    <WrappedComponent />       |
          +---------------+---------------+
                          |
                          | returns
                          v
          +-------------------------------+
          |  Enhanced Component           |
          |  UserListWithLoading          |
          |  (drop-in replacement)        |
          +-------------------------------+
```

### Mermaid (renders on GitHub)
```mermaid
flowchart LR
  A[User Component<br/>UserList] --> B{{withLoadingIndicator HOC<br/><code>(props) => isLoading ? Spinner : <Wrapped/></code>}}
  B --> C[Enhanced Component<br/>UserListWithLoading]
  D[Props<br/><code>{ isLoading, data }</code>] --> B
  style B stroke-width:2px,stroke-dasharray: 5 5
```
