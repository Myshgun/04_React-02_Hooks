import { use } from "react";
import { LoginForm } from "./components/LoginForm";
import "./App.css";

const USER_URL = "https://jsonplaceholder.typicode.com/users/1";

const fetchUser = () => {
	return fetch(USER_URL).then((res) => res.json());
};

export default function App() {
	const user = use(fetchUser());

	return <LoginForm initialUser={user} />;
}
