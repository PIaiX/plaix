import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { generateTempPassword, hashPassword } from "@/lib/password";

export type Role = "client" | "admin";
export type LeadStatus = "new" | "in_progress" | "qualified" | "won" | "closed";

export type UserRow = {
  id: number;
  email: string;
  name: string;
  password_hash: string;
  role: Role;
  created_at: string;
};

export type LeadRow = {
  id: number;
  public_id: string;
  user_id: number | null;
  service: string;
  name: string;
  contact: string;
  company: string | null;
  message: string | null;
  budget: string | null;
  source: string;
  status: LeadStatus;
  admin_note: string | null;
  consent: number;
  created_at: string;
  updated_at: string;
};

export type LeadWithUser = LeadRow & { user_email?: string | null; user_name?: string | null };

export type ProjectRow = {
  id: number;
  user_id: number;
  name: string;
  summary: string | null;
  stage: string;
  progress: number;
  next_step: string | null;
  manager_name: string | null;
  manager_contact: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type ProjectWithUser = ProjectRow & { user_name: string; user_email: string };
export type MilestoneRow = {
  id: number;
  project_id: number;
  title: string;
  due_date: string | null;
  status: "planned" | "done";
  created_at: string;
};
export type DocumentRow = {
  id: number;
  project_id: number;
  title: string;
  url: string | null;
  note: string | null;
  created_at: string;
};
export type DocumentWithProject = DocumentRow & { project_name: string };

type DbGlobal = typeof globalThis & { __plaixDb?: DatabaseSync; __plaixDbPath?: string };

const globalForDb = globalThis as DbGlobal;

const DB_PATH =
  process.env.PLAIX_DB_PATH?.trim() || path.join(process.cwd(), ".data", "plaix.sqlite");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client','admin')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  public_id TEXT NOT NULL UNIQUE,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  service TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  company TEXT,
  message TEXT,
  budget TEXT,
  source TEXT NOT NULL DEFAULT 'website',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','in_progress','qualified','won','closed')),
  admin_note TEXT,
  consent INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  summary TEXT,
  stage TEXT NOT NULL DEFAULT 'Погружение',
  progress INTEGER NOT NULL DEFAULT 0,
  next_step TEXT,
  manager_name TEXT,
  manager_contact TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','done')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS milestones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  due_date TEXT,
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','done')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT,
  note TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS password_resets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token_hash TEXT NOT NULL UNIQUE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_user ON leads(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_projects_user ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_milestones_project ON milestones(project_id);
CREATE INDEX IF NOT EXISTS idx_documents_project ON documents(project_id);
`;

function nowIso() {
  return new Date().toISOString();
}

function openDatabase(): DatabaseSync {
  if (DB_PATH !== ":memory:") {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  }
  const database = new DatabaseSync(DB_PATH);
  database.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  database.exec(SCHEMA);
  seedAdmin(database);
  return database;
}

function seedAdmin(database: DatabaseSync) {
  const existing = database
    .prepare("SELECT COUNT(*) AS count FROM users WHERE role = 'admin'")
    .get() as { count: number };

  if (Number(existing.count) > 0) return;

  const email = process.env.PLAIX_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.PLAIX_ADMIN_PASSWORD;
  if (!email || !password || password.length < 10) return;

  database
    .prepare(
      "INSERT INTO users (email, name, password_hash, role, created_at) VALUES (?, ?, ?, 'admin', ?)",
    )
    .run(email, "Администратор Plaix", hashPassword(password), nowIso());
}

export function getDb(): DatabaseSync {
  if (globalForDb.__plaixDb && globalForDb.__plaixDbPath === DB_PATH) {
    return globalForDb.__plaixDb;
  }

  const database = openDatabase();
  globalForDb.__plaixDb = database;
  globalForDb.__plaixDbPath = DB_PATH;
  return database;
}

export function makePublicLeadId(): string {
  const date = new Date().toISOString().slice(2, 10).replaceAll("-", "");
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  return `PLX-${date}-${suffix}`;
}

/* Users */

export function findUserByEmail(email: string): UserRow | undefined {
  return getDb()
    .prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE")
    .get(email.trim().toLowerCase()) as unknown as UserRow | undefined;
}

export function findUserById(id: number): UserRow | undefined {
  return getDb().prepare("SELECT * FROM users WHERE id = ?").get(id) as unknown as
    | UserRow
    | undefined;
}

export function createUser(input: {
  email: string;
  name: string;
  passwordHash: string;
  role?: Role;
}): number {
  const result = getDb()
    .prepare("INSERT INTO users (email, name, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(
      input.email.trim().toLowerCase(),
      input.name.trim(),
      input.passwordHash,
      input.role ?? "client",
      nowIso(),
    );
  return Number(result.lastInsertRowid);
}

export function listClients(): UserRow[] {
  return getDb()
    .prepare("SELECT * FROM users WHERE role = 'client' ORDER BY created_at DESC, id DESC")
    .all() as unknown as UserRow[];
}

export function updateUserName(userId: number, name: string) {
  getDb().prepare("UPDATE users SET name = ? WHERE id = ?").run(name.trim(), userId);
}

export function updateUserPassword(userId: number, passwordHash: string) {
  getDb().prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(passwordHash, userId);
}

export function resetUserPassword(userId: number): string {
  const tempPassword = generateTempPassword(14);
  updateUserPassword(userId, hashPassword(tempPassword));
  deleteSessionsForUser(userId);
  return tempPassword;
}

export function countUsersByRole(role: Role): number {
  const row = getDb().prepare("SELECT COUNT(*) AS count FROM users WHERE role = ?").get(role) as {
    count: number;
  };
  return Number(row.count);
}

/* Sessions */

export function createSession(userId: number, tokenHash: string, expiresAt: string) {
  getDb().prepare("DELETE FROM sessions WHERE expires_at <= ?").run(nowIso());
  getDb()
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)")
    .run(tokenHash, userId, expiresAt, nowIso());
}

export function findSessionUser(tokenHash: string): UserRow | undefined {
  return getDb()
    .prepare(
      `SELECT users.* FROM sessions
       JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .get(tokenHash, nowIso()) as unknown as UserRow | undefined;
}

export function deleteSession(tokenHash: string) {
  getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
}

export function deleteSessionsForUser(userId: number) {
  getDb().prepare("DELETE FROM sessions WHERE user_id = ?").run(userId);
}

/* Leads */

export function createLead(input: {
  userId?: number | null;
  service?: string;
  name: string;
  contact: string;
  company?: string;
  message?: string;
  budget?: string;
  source?: string;
  consent: boolean;
}): { id: number; publicId: string } {
  const now = nowIso();
  const publicId = makePublicLeadId();
  const result = getDb()
    .prepare(
      `INSERT INTO leads (public_id, user_id, service, name, contact, company, message, budget, source, status, consent, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?)`,
    )
    .run(
      publicId,
      input.userId ?? null,
      input.service ?? "",
      input.name.trim(),
      input.contact.trim(),
      input.company?.trim() || null,
      input.message?.trim() || null,
      input.budget?.trim() || null,
      input.source ?? "website",
      input.consent ? 1 : 0,
      now,
      now,
    );
  return { id: Number(result.lastInsertRowid), publicId };
}

export function getLead(id: number): LeadWithUser | undefined {
  return getDb()
    .prepare(
      `SELECT leads.*, users.email AS user_email, users.name AS user_name
       FROM leads LEFT JOIN users ON users.id = leads.user_id WHERE leads.id = ?`,
    )
    .get(id) as unknown as LeadWithUser | undefined;
}

export function listLeads(status?: LeadStatus | ""): LeadWithUser[] {
  if (status) {
    return getDb()
      .prepare(
        `SELECT leads.*, users.email AS user_email, users.name AS user_name
         FROM leads LEFT JOIN users ON users.id = leads.user_id
         WHERE leads.status = ? ORDER BY leads.created_at DESC, leads.id DESC`,
      )
      .all(status) as unknown as LeadWithUser[];
  }
  return getDb()
    .prepare(
      `SELECT leads.*, users.email AS user_email, users.name AS user_name
       FROM leads LEFT JOIN users ON users.id = leads.user_id
       ORDER BY leads.created_at DESC, leads.id DESC LIMIT 200`,
    )
    .all() as unknown as LeadWithUser[];
}

export function listLeadsForUser(userId: number): LeadRow[] {
  return getDb()
    .prepare("SELECT * FROM leads WHERE user_id = ? ORDER BY created_at DESC, id DESC")
    .all(userId) as unknown as LeadRow[];
}

export function updateLead(id: number, status: LeadStatus, adminNote: string | null) {
  getDb()
    .prepare("UPDATE leads SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?")
    .run(status, adminNote?.trim() || null, nowIso(), id);
}

export function latestLeads(limit = 5): LeadWithUser[] {
  return listLeads("").slice(0, limit);
}

/* Projects */

export function listProjectsForUser(userId: number): ProjectRow[] {
  return getDb()
    .prepare("SELECT * FROM projects WHERE user_id = ? ORDER BY updated_at DESC, id DESC")
    .all(userId) as unknown as ProjectRow[];
}

export function getProject(id: number): ProjectWithUser | undefined {
  return getDb()
    .prepare(
      `SELECT projects.*, users.name AS user_name, users.email AS user_email
       FROM projects JOIN users ON users.id = projects.user_id WHERE projects.id = ?`,
    )
    .get(id) as unknown as ProjectWithUser | undefined;
}

export function getProjectForUser(id: number, userId: number): ProjectRow | undefined {
  return getDb()
    .prepare("SELECT * FROM projects WHERE id = ? AND user_id = ?")
    .get(id, userId) as unknown as ProjectRow | undefined;
}

export function listAllProjects(): ProjectWithUser[] {
  return getDb()
    .prepare(
      `SELECT projects.*, users.name AS user_name, users.email AS user_email
       FROM projects JOIN users ON users.id = projects.user_id
       ORDER BY projects.updated_at DESC, projects.id DESC`,
    )
    .all() as unknown as ProjectWithUser[];
}

export function listProjectsForClient(clientId: number): ProjectWithUser[] {
  return getDb()
    .prepare(
      `SELECT projects.*, users.name AS user_name, users.email AS user_email
       FROM projects JOIN users ON users.id = projects.user_id
       WHERE projects.user_id = ? ORDER BY projects.updated_at DESC, projects.id DESC`,
    )
    .all(clientId) as unknown as ProjectWithUser[];
}

export function createProject(input: {
  userId: number;
  name: string;
  summary?: string;
  stage?: string;
  progress?: number;
  nextStep?: string;
  managerName?: string;
  managerContact?: string;
}): number {
  const now = nowIso();
  const result = getDb()
    .prepare(
      `INSERT INTO projects (user_id, name, summary, stage, progress, next_step, manager_name, manager_contact, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
    )
    .run(
      input.userId,
      input.name.trim(),
      input.summary?.trim() || null,
      input.stage?.trim() || "Погружение",
      Math.max(0, Math.min(100, input.progress ?? 0)),
      input.nextStep?.trim() || null,
      input.managerName?.trim() || null,
      input.managerContact?.trim() || null,
      now,
      now,
    );
  return Number(result.lastInsertRowid);
}

export function updateProject(
  id: number,
  input: {
    name: string;
    summary: string;
    stage: string;
    progress: number;
    nextStep: string;
    managerName: string;
    managerContact: string;
    status: "active" | "paused" | "done";
  },
) {
  getDb()
    .prepare(
      `UPDATE projects SET name = ?, summary = ?, stage = ?, progress = ?, next_step = ?,
       manager_name = ?, manager_contact = ?, status = ?, updated_at = ? WHERE id = ?`,
    )
    .run(
      input.name.trim(),
      input.summary.trim() || null,
      input.stage.trim() || "Погружение",
      Math.max(0, Math.min(100, Math.round(input.progress))),
      input.nextStep.trim() || null,
      input.managerName.trim() || null,
      input.managerContact.trim() || null,
      input.status,
      nowIso(),
      id,
    );
}

export function touchProject(id: number) {
  getDb().prepare("UPDATE projects SET updated_at = ? WHERE id = ?").run(nowIso(), id);
}

/* Milestones */

export function listMilestones(projectId: number): MilestoneRow[] {
  return getDb()
    .prepare("SELECT * FROM milestones WHERE project_id = ? ORDER BY status = 'done', due_date IS NULL, due_date, id")
    .all(projectId) as unknown as MilestoneRow[];
}

export function createMilestone(projectId: number, title: string, dueDate?: string) {
  getDb()
    .prepare("INSERT INTO milestones (project_id, title, due_date, created_at) VALUES (?, ?, ?, ?)")
    .run(projectId, title.trim(), dueDate?.trim() || null, nowIso());
  touchProject(projectId);
}

export function toggleMilestone(id: number, projectId: number) {
  getDb()
    .prepare(
      "UPDATE milestones SET status = CASE WHEN status = 'done' THEN 'planned' ELSE 'done' END WHERE id = ? AND project_id = ?",
    )
    .run(id, projectId);
  touchProject(projectId);
}

export function deleteMilestone(id: number, projectId: number) {
  getDb().prepare("DELETE FROM milestones WHERE id = ? AND project_id = ?").run(id, projectId);
  touchProject(projectId);
}

/* Documents */

export function listDocuments(projectId: number): DocumentRow[] {
  return getDb()
    .prepare("SELECT * FROM documents WHERE project_id = ? ORDER BY created_at DESC, id DESC")
    .all(projectId) as unknown as DocumentRow[];
}

export function listDocumentsForUser(userId: number): DocumentWithProject[] {
  return getDb()
    .prepare(
      `SELECT documents.*, projects.name AS project_name
       FROM documents JOIN projects ON projects.id = documents.project_id
       WHERE projects.user_id = ? ORDER BY documents.created_at DESC, documents.id DESC`,
    )
    .all(userId) as unknown as DocumentWithProject[];
}

export function createDocument(projectId: number, title: string, url?: string, note?: string) {
  getDb()
    .prepare("INSERT INTO documents (project_id, title, url, note, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(projectId, title.trim(), url?.trim() || null, note?.trim() || null, nowIso());
  touchProject(projectId);
}

export function deleteDocument(id: number, projectId: number) {
  getDb().prepare("DELETE FROM documents WHERE id = ? AND project_id = ?").run(id, projectId);
  touchProject(projectId);
}

/* Password resets */

export function createPasswordReset(userId: number, tokenHash: string, expiresAt: string) {
  getDb()
    .prepare("UPDATE password_resets SET used_at = ? WHERE user_id = ? AND used_at IS NULL")
    .run(nowIso(), userId);
  getDb()
    .prepare(
      "INSERT INTO password_resets (token_hash, user_id, expires_at, used_at, created_at) VALUES (?, ?, ?, NULL, ?)",
    )
    .run(tokenHash, userId, expiresAt, nowIso());
}

export function findPasswordReset(tokenHash: string):
  | { id: number; user_id: number; expires_at: string; used_at: string | null; email: string; name: string }
  | undefined {
  return getDb()
    .prepare(
      `SELECT password_resets.id, password_resets.user_id, password_resets.expires_at, password_resets.used_at,
              users.email, users.name
       FROM password_resets JOIN users ON users.id = password_resets.user_id
       WHERE password_resets.token_hash = ?`,
    )
    .get(tokenHash) as unknown as
    | { id: number; user_id: number; expires_at: string; used_at: string | null; email: string; name: string }
    | undefined;
}

export function consumePasswordReset(id: number) {
  getDb().prepare("UPDATE password_resets SET used_at = ? WHERE id = ?").run(nowIso(), id);
}

/* Dashboard */

export function getDashboardCounts() {
  const db = getDb();
  const one = (sql: string, ...params: Array<string | number>) => {
    const row = db.prepare(sql).get(...params) as { count: number };
    return Number(row.count);
  };
  return {
    newLeads: one("SELECT COUNT(*) AS count FROM leads WHERE status = 'new'"),
    allLeads: one("SELECT COUNT(*) AS count FROM leads"),
    clients: one("SELECT COUNT(*) AS count FROM users WHERE role = 'client'"),
    projects: one("SELECT COUNT(*) AS count FROM projects"),
    activeProjects: one("SELECT COUNT(*) AS count FROM projects WHERE status = 'active'"),
  };
}
