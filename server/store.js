import pg from 'pg';
import { mkdir } from 'node:fs/promises';

const schema=`
CREATE TABLE IF NOT EXISTS players (
 id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
 password_hash TEXT NOT NULL, salt TEXT NOT NULL, color TEXT NOT NULL,
 state JSONB NOT NULL, revision INTEGER NOT NULL DEFAULT 0,
 created_at BIGINT NOT NULL
);
ALTER TABLE players ADD COLUMN IF NOT EXISTS avatar JSONB NOT NULL DEFAULT '{}';
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 expires_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS answer_requests (
 player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 request_id TEXT NOT NULL, result JSONB NOT NULL, PRIMARY KEY(player_id,request_id)
);
CREATE TABLE IF NOT EXISTS practice_submissions (
 player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 grade INTEGER NOT NULL, subject TEXT NOT NULL, lesson_id TEXT NOT NULL,
 body TEXT NOT NULL, updated_at BIGINT NOT NULL,
 PRIMARY KEY(player_id,grade,subject,lesson_id)
);
ALTER TABLE practice_submissions ADD COLUMN IF NOT EXISTS artifact JSONB;
CREATE TABLE IF NOT EXISTS auth_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at BIGINT NOT NULL);
CREATE TABLE IF NOT EXISTS presence (
 id TEXT PRIMARY KEY, player_id TEXT, name TEXT NOT NULL, color TEXT NOT NULL,
 mode TEXT NOT NULL DEFAULT 'yard', x DOUBLE PRECISION NOT NULL DEFAULT 0,
 y DOUBLE PRECISION NOT NULL DEFAULT 0, z DOUBLE PRECISION NOT NULL DEFAULT 0,
 rot DOUBLE PRECISION NOT NULL DEFAULT 0, seated BOOLEAN NOT NULL DEFAULT FALSE,
 seat_number INTEGER, updated_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_presence_updated_at ON presence(updated_at);
ALTER TABLE presence ADD COLUMN IF NOT EXISTS avatar JSONB;
ALTER TABLE presence ADD COLUMN IF NOT EXISTS activity_slot TEXT;
ALTER TABLE presence ADD COLUMN IF NOT EXISTS activity_motion JSONB;
ALTER TABLE presence ADD COLUMN IF NOT EXISTS chat_token_hash TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_presence_activity_slot ON presence(activity_slot) WHERE activity_slot IS NOT NULL;
CREATE TABLE IF NOT EXISTS chat_messages (
 id BIGSERIAL PRIMARY KEY, sender_id TEXT NOT NULL, client_message_id TEXT NOT NULL,
 name TEXT NOT NULL, color TEXT NOT NULL, mode TEXT NOT NULL CHECK(mode IN ('yard','class')),
 body TEXT NOT NULL, created_at BIGINT NOT NULL, UNIQUE(sender_id,client_message_id)
);
CREATE INDEX IF NOT EXISTS idx_chat_room ON chat_messages(mode,id DESC);
CREATE INDEX IF NOT EXISTS idx_chat_created ON chat_messages(created_at);
`;

export async function createStore({url=process.env.DATABASE_URL||process.env.POSTGRES_URL,localPath=process.env.LOCAL_DB_PATH||'data/classroom'}={}) {
 let db,close,transaction;
 if(url){
  const pool=new pg.Pool({connectionString:url,max:3,connectionTimeoutMillis:10000,idleTimeoutMillis:10000});
  db=pool;close=()=>pool.end();
  transaction=async fn=>{const client=await pool.connect();try{await client.query('BEGIN');const value=await fn(client);await client.query('COMMIT');return value;}catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}};
 }else{
  if(process.env.VERCEL||process.env.NODE_ENV==='production')throw new Error('DATABASE_URL is required for deployed accounts');
  const {PGlite}=await import('@electric-sql/pglite');
  if(localPath!==':memory:')await mkdir(localPath,{recursive:true});
  db=new PGlite(localPath===':memory:'?undefined:localPath);await db.waitReady;close=()=>db.close();
  transaction=fn=>db.transaction(fn);
 }
 // Idempotent bootstrap; schema is shared by real Postgres and local Postgres WASM.
 for(const statement of schema.split(';').filter(s=>s.trim()))await db.query(statement);
 return {query:(sql,params)=>db.query(sql,params),transaction,close};
}
