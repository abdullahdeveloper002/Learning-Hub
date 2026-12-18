"use client";

import { useSyncExternalStore } from "react";
import { forgetAccount, leaveAccount } from "@/modules/account/lib/sync";
import { stopReminders } from "@/modules/reminder/lib/reminder";

// Who is logged in. Asked of the server once, the first time anything needs it:
// { status: "loading" | "in" | "out", user }.
const LOADING = { status: "loading", user: null };
let state = LOADING;
let started = false;
const listeners = new Set();

function set(next) {
  state = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (started) return;
  started = true;
  fetch("/api/auth/me", { cache: "no-store" })
    .then((response) => response.json())
    .then(({ user }) => set(user ? { status: "in", user } : { status: "out", user: null }))
    .catch(() => set({ status: "out", user: null })); // offline: carry on as a guest
}

function subscribe(listener) {
  listeners.add(listener);
  load();
  return () => listeners.delete(listener);
}

export const useAccount = () => useSyncExternalStore(subscribe, () => state, () => LOADING);

// The answer is { user } or { error: "<code>" } (a key of messages "account.errors").
async function send(path, body) {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body ?? {}),
    });
    const data = await response.json();
    return response.ok ? data : { error: data.error?.code ?? "invalid" };
  } catch {
    return { error: "network" };
  }
}

async function enter(path, body) {
  const result = await send(path, body);
  if (result.user) set({ status: "in", user: result.user });
  return result;
}

export const signUp = (details) => enter("/api/auth/signup", details);
export const logIn = (details) => enter("/api/auth/login", details);

export async function logOut() {
  // Needs the session, so before it ends.
  if (state.status === "in" && !(await leaveAccount(state.user.id))) return { error: "network" };
  await stopReminders(); // the daily reminder belongs to this account
  await send("/api/auth/logout");
  set({ status: "out", user: null });
  return {};
}

// Delete the account. `proof` is { password }, or { email } for an account made
// with Google (it has no password). On success this device is logged out; the
// progress kept in this browser stays.
export async function deleteAccount(proof) {
  const result = await send("/api/auth/delete", proof);
  if (!result.error) {
    await stopReminders();
    forgetAccount();
    set({ status: "out", user: null });
  }
  return result;
}
