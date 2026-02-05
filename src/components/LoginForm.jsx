import { useActionState, useFormStatus } from "react";

const loginAction = async (prev, formData) => {
	const email = formData.get("email");
	if (!email.includes("@")) return { error: "Invalid email", user: null };

	const user = await fetch(
		"https://jsonplaceholder.typicode.com/users/1",
	).then((res) => res.json());
	return { error: null, user };
};

export function SubmitButton() {
	const { pending } = useFormStatus();

	return (
		<button type="submit" disabled={pending}>
			{pending ? "Logging in…" : "Login"}
		</button>
	);
}

const initialState = {
	error: null,
	user: null,
};

export function LoginForm({ initialUser }) {
	const [state, action] = useActionState(loginAction, {
		...initialState,
		user: initialUser,
	});

	console.log(state);

	return (
		<div>
			{!state.user ? (
				<form action={action}>
					<input name="email" type="email" placeholder="email" />
					<input
						name="password"
						type="password"
						placeholder="password"
					/>

					<SubmitButton />

					{state.error && <p>{state.error}</p>}
				</form>
			) : (
				<>
					<p>Welcome back, {state.user.name}!</p>

					<form action={action}>
						<button type="submit" name="logout" value="true">
							Logout
						</button>
					</form>
				</>
			)}
		</div>
	);
}
