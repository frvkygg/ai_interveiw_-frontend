import db from "../../data/mock-db.json";

type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

type Feature = {
  id: string;
  title: string;
  description: string;
};

type ProgressRecord = {
  id: string;
  userId: string;
  category: string;
  completion: number;
  lastUpdated: string;
};

type HistoryRecord = {
  id: string;
  userId: string;
  title: string;
  date: string;
  result: string;
  note: string;
};

type MockTestOption = {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
};

type MockTestResult = {
  id: string;
  userId: string;
  title: string;
  date: string;
  successRate: number;
  confidence: number;
  score: number;
};

type CurrentMockTest = {
  userId: string;
  testId: string;
  title: string;
  startedAt: string;
  primaryLanguage: string;
  secondaryLanguage: string;
};

type MembershipTier = {
  id: string;
  title: string;
  price: string;
  benefits: string[];
};

type Service = {
  id: string;
  title: string;
  description: string;
  cta: string;
};

type UserMembership = {
  userId: string;
  planId: string;
  planTitle: string;
  subscribedAt: string;
};

type AuthFailure = {
  success: false;
  message: string;
};

type AuthSuccess = {
  success: true;
  user: User;
};

type AuthResult = AuthFailure | AuthSuccess;

const LOCAL_USERS_KEY = "ai-interview-coach-users";
const LOCAL_SESSION_KEY = "ai-interview-coach-user";
const LOCAL_MEMBERSHIP_KEY = "ai-interview-coach-membership";
const LOCAL_CURRENT_TEST_KEY = "ai-interview-coach-current-test";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const getInitialUsers = (): User[] => {
  return db.users as User[];
};

const getStoredUsers = (): User[] => {
  if (typeof window === "undefined") return getInitialUsers();
  const stored = window.localStorage.getItem(LOCAL_USERS_KEY);
  if (stored) return JSON.parse(stored) as User[];
  const initial = getInitialUsers();
  window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(initial));
  return initial;
};

const saveUsers = (users: User[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
};

export const findUserByEmail = (email: string) => {
  const users = getStoredUsers();
  return users.find((user) => normalizeEmail(user.email) === normalizeEmail(email));
};

export const validateUser = (email: string, password: string): AuthResult => {
  const trimmedEmail = email.trim();
  const trimmedPassword = password.trim();

  if (!trimmedEmail || !trimmedPassword) {
    return { success: false, message: "Please enter both email and password." };
  }

  const user = findUserByEmail(trimmedEmail);
  if (!user) {
    return { success: false, message: "No account found for that email." };
  }

  if (user.password !== trimmedPassword) {
    return { success: false, message: "Incorrect password. Please try again." };
  }

  return { success: true, user };
};

export const registerUser = (name: string, email: string, password: string): AuthResult => {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPassword = password.trim();

  if (!trimmedName || !trimmedEmail || !trimmedPassword) {
    return { success: false, message: "Please fill in name, email, and password." };
  }

  const users = getStoredUsers();
  const existing = findUserByEmail(trimmedEmail);

  if (existing) {
    return { success: false, message: "An account with this email already exists." };
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    name: trimmedName,
    email: trimmedEmail,
    password: trimmedPassword,
  };

  const updated = [...users, newUser];
  saveUsers(updated);
  return { success: true, user: newUser };
};

export const saveUserSession = (user: User) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
};

export const getUserSession = (): User | null => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(LOCAL_SESSION_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
};

export const clearUserSession = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(LOCAL_SESSION_KEY);
};

export const getDashboardData = () => {
  return {
    features: db.features as Feature[],
    progress: db.progress as ProgressRecord[],
    history: db.history as HistoryRecord[],
  };
};

export const getAvailableMockTests = (): MockTestOption[] => {
  return db.tests as MockTestOption[];
};

export const getUserTestHistory = (userId: string): MockTestResult[] => {
  return (db.results as MockTestResult[]).filter((item) => item.userId === userId);
};

export const getUserTestOverview = (userId: string) => {
  const results = getUserTestHistory(userId);
  const total = results.length;
  const successRate = total ? Math.round(results.reduce((sum, item) => sum + item.successRate, 0) / total) : 0;
  const averageConfidence = total ? Math.round(results.reduce((sum, item) => sum + item.confidence, 0) / total) : 0;
  return {
    total,
    successRate,
    averageConfidence,
    results,
  };
};

export const getMembershipTiers = (): MembershipTier[] => {
  return db.membership as MembershipTier[];
};

export const getMembershipTierById = (id: string): MembershipTier | undefined => {
  return getMembershipTiers().find((tier) => tier.id === id);
};

export const getAvailableServices = (): Service[] => {
  return db.services as Service[];
};

const getStoredMemberships = (): UserMembership[] => {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(LOCAL_MEMBERSHIP_KEY);
  return raw ? (JSON.parse(raw) as UserMembership[]) : [];
};

const saveMemberships = (memberships: UserMembership[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LOCAL_MEMBERSHIP_KEY, JSON.stringify(memberships));
};

export const getUserMembership = (userId: string): UserMembership | null => {
  const memberships = getStoredMemberships();
  return memberships.find((entry) => entry.userId === userId) ?? null;
};

export const subscribeMembership = (userId: string, plan: MembershipTier) => {
  const memberships = getStoredMemberships();
  const existing = memberships.filter((entry) => entry.userId !== userId);
  const newEntry: UserMembership = {
    userId,
    planId: plan.id,
    planTitle: plan.title,
    subscribedAt: new Date().toISOString(),
  };
  saveMemberships([...existing, newEntry]);
  return newEntry;
};

export const startMockTest = (
  userId: string,
  testId: string,
  title: string,
  primaryLanguage: string,
  secondaryLanguage?: string,
): CurrentMockTest | null => {
  if (typeof window === "undefined") return null;
  const current: CurrentMockTest = {
    userId,
    testId,
    title,
    startedAt: new Date().toISOString(),
    primaryLanguage,
    secondaryLanguage: secondaryLanguage || "",
  };
  window.localStorage.setItem(LOCAL_CURRENT_TEST_KEY, JSON.stringify(current));
  return current;
};

export const getCurrentMockTest = (): CurrentMockTest | null => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(LOCAL_CURRENT_TEST_KEY);
  return raw ? (JSON.parse(raw) as CurrentMockTest) : null;
};

export const clearCurrentMockTest = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(LOCAL_CURRENT_TEST_KEY);
};
