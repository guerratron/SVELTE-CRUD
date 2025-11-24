<script lang="ts">
	import { page } from '$app/state';
	import { superForm } from 'sveltekit-superforms';
	import spinner from '$lib/spinner.svg';

	let { data } = $props();
	let cont = 1;
	const nextCount = () => cont++;
	const getCount = () => cont;

	const { form, errors, enhance, delayed, message, constraints, reset } = superForm(data.form, {
		resetForm: false,
		onUpdated() {
			// Fix for resetting the form when creating a user.
			if (!data.form.data.id) {
				reset({ keepMessage: true });
			}
		}
	});
</script>

<h1>Superforms CRUD</h1>
<!-- 
<h3>Users</h3>
{
	id: z.string().regex(/^\d+$/).trim(),
	name: z.string().min(2).trim(),
	first: z.string().min(2).trim(),
	last: z.string().min(2).trim(),
	email: z.string().email().trim(),
	freg: z.iso.date().safeParse(new Date()),
	notes: z.string().max(100).trim()
}
<div class="users">
	{#if $form.id}
		<form action="/users">
			<button>Create new</button>
		</form>
	{/if}
	{#each data.users as user}
		<a href="/users/{user.id}">{user.name}</a>
	{/each}
</div>-->

{#if $message}
	<!-- eslint-disable-next-line svelte/valid-compile -->
	<h4 class="message" class:success={page.status < 400} class:error={page.status >= 400}>
		{$message}
	</h4>
{/if}

<h2>{!$form.id ? 'Create' : 'Update'} user</h2>

<form name="form1" method="POST" action="/users" use:enhance>
	<input type="hidden" name="id" bind:value={$form.id} />

	<label>
		Name: 
		<input
			name="name"
			aria-invalid={$errors.name ? 'true' : undefined}
			bind:value={$form.name}
			{...$constraints.name}
		/>
		{#if $errors.name}<span class="invalid">{$errors.name}</span>{/if}
	</label>

	<label>
		First: 
		<input
			name="first"
			aria-invalid={$errors.first ? 'true' : undefined}
			bind:value={$form.first}
			{...$constraints.first}
		/>
		{#if $errors.first}<span class="invalid">{$errors.first}</span>{/if}
	</label>
	
	<label>
		Last : &ensp;
		<input
			name="last"
			aria-invalid={$errors.last ? 'true' : undefined}
			bind:value={$form.last}
			{...$constraints.last}
		/>
		{#if $errors.last}<span class="invalid">{$errors.last}</span>{/if}
	</label>

	<label>
		E-mail: 
		<input
			name="email"
			type="email"
			aria-invalid={$errors.email ? 'true' : undefined}
			bind:value={$form.email}
			{...$constraints.email}
		/>
		{#if $errors.email}<span class="invalid">{$errors.email}</span>{/if}
	</label>
	
	<label>
		F.reg: 
		<input
			name="freg"
			aria-invalid={$errors.freg ? 'true' : undefined}
			bind:value={$form.freg}
			{...$constraints.freg}
		/>
		{#if $errors.name}<span class="invalid">{$errors.freg}</span>{/if}
	</label>
	
	<label>
		Notes: 
		<input
			name="notes"
			aria-invalid={$errors.notes ? 'true' : undefined}
			bind:value={$form.notes}
			{...$constraints.notes}
		/>
		{#if $errors.name}<span class="invalid">{$errors.notes}</span>{/if}
	</label>

	<div class="buttons">
		<button>Submit</button>
		{#if $form.id}
            <button name="clean" class="clean"
				onclick={(e) =>{ e.preventDefault(); (location.href = "/users")}}>
				Clean
			</button>
			<button name="delete" class="danger right"
				onclick={(e) => !confirm('Are you sure?') && e.preventDefault()}>
				Delete user
			</button>
		{/if}
		{#if $delayed}<img src={spinner} alt="Loading..." />{/if}
	</div>
	<div><input type="checkbox" name="delay" /> Delay response 2s</div>
</form>

	<hr />
<h3>Users</h3>
<div class="users">

	<table>
		<thead>
			<tr>
				<th>Num.</th> <th>Names</th> <th>Email</th> <th>Date</th> <th>Notes</th>
			</tr>
		</thead>
		<tbody>
	{#each data.users as user}
        <tr class="{getCount() > 2 ? "hidden" : ""}">
			<td><a href="/users/{user.id}">{nextCount()+""}</a></td>
			<td>{user.name}, {user.first} {user.last}</td>
			<td>{user.email}</td>
			<td>{user.freg}</td>
			<td>{user.notes}</td>
		</tr>
	{/each}
		</tbody>
		<tfoot>
			<tr>
				<td colspan="5"><hr />
                    Total: {(getCount())+" Regs"}
                <hr /></td>
			</tr>
		</tfoot>
	</table>
	<hr />
</div>

<div class="follow">
	<hr />
	<a target="_blank" href="https://superforms.rocks/crud">Follow along the tutorial here!</a>
</div>

<style>
/*	form {
		display: flex;
		flex-direction: row;
		gap: 0.5em;
		align-items: flex-start;
		margin-bottom: 2em;
	}

*/
    label {
        display:inline-flex;
        max-width: 30%;
	}
	input {
        display:inline-flex;
		background-color: #dedede;
        max-width: 65%;
	}

	hr {
		width: 100%;
		margin-block: 2em;
	}

	.buttons {
		display: flex;
		width: min-content;
		gap: 0.75rem;
		align-items: center;
	}

	.buttons img {
		margin-bottom: 0;
		max-width: 24px;
	}

	.message {
		color: white;
		padding: 7px 10px;
		border-radius: 2px;
	}

	.invalid {
		color: red;
	}

	.delay {
		background-color: lightblue;
	}

	.message.success {
		background-color: green;
	}

	.message.error {
		background-color: red;
	}

	.right {
		position: absolute;
        right: 22%;
	}
	.danger {
		background-color: brown;
	}
	.clean {
		background-color: olive;
	}
    
	.hidden {
		color: red;
	}

	/*.users {
		columns: 3 150px;
	}*/
	.users > * {
		/*display: block;*/
		white-space: nowrap;
		overflow-x: hidden;
	}

	.users a:hover {
		border-bottom: none;
	}

	.follow {
		margin-top: 3rem;
	}
</style>
