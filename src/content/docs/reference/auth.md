---
title: Authentication
description: Manage user identity with CoreBase Auth.
sidebar:
  order: 1
---

CoreBase provides a simple way to authenticate users using email and password.

## Sign Up

Create a new user account.

```javascript
const { data, error } = await corebase.auth.signUp({
  email: 'avi@gmail.com',
  password: 'password123',
  name: 'Avi Pradhan'
});

if (error) {
  console.error('Signup failed:', error.message);
} else {
  console.log('User created:', data.user);
}
```

### Parameters

| Name | Type | Description |
| :--- | :--- | :--- |
| `email` | `string` | The user's email address. |
| `password` | `string` | The user's password. |
| `name` | `string` | (Optional) The user's full name. |

## Sign In

Log in an existing user.

```javascript
const { data, error } = await corebase.auth.signIn({
  email: 'avi@gmail.com',
  password: 'password123'
});

if (error) {
  console.error('Login failed:', error.message);
} else {
  console.log('Logged in user:', data.user);
  console.log('Access token:', data.access_token);
}
```

## Get Current User

Retrieve the currently logged-in user.

```javascript
const { data, error } = await corebase.auth.getUser();

if (data) {
  console.log('Current user:', data.user);
}
```

## Sign Out

Log out the current user.

```javascript
await corebase.auth.signOut();
```
