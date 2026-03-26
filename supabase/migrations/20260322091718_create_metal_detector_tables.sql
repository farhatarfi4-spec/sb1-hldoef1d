/*
  # Metal Detector App Database Schema

  1. New Tables
    - `detector_sessions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `started_at` (timestamptz)
      - `ended_at` (timestamptz, nullable)
      - `location` (text, nullable)
      - `ground_balance` (integer)
      - `sensitivity` (integer)
      - `discrimination` (integer)
      - `notes` (text, nullable)
      - `created_at` (timestamptz)

    - `detector_finds`
      - `id` (uuid, primary key)
      - `session_id` (uuid, references detector_sessions)
      - `user_id` (uuid, references auth.users)
      - `target_type` (text)
      - `signal_strength` (integer)
      - `depth` (integer, in cm)
      - `conductivity` (integer)
      - `ferrous` (boolean)
      - `latitude` (decimal, nullable)
      - `longitude` (decimal, nullable)
      - `notes` (text, nullable)
      - `created_at` (timestamptz)

    - `detector_settings`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `profile_name` (text)
      - `ground_balance` (integer)
      - `sensitivity` (integer)
      - `discrimination` (integer)
      - `threshold` (integer)
      - `volume` (integer)
      - `is_default` (boolean)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

CREATE TABLE IF NOT EXISTS detector_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  started_at timestamptz DEFAULT now(),
  ended_at timestamptz,
  location text,
  ground_balance integer DEFAULT 50,
  sensitivity integer DEFAULT 75,
  discrimination integer DEFAULT 30,
  notes text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS detector_finds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES detector_sessions(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  target_type text NOT NULL,
  signal_strength integer NOT NULL,
  depth integer NOT NULL,
  conductivity integer NOT NULL,
  ferrous boolean DEFAULT false,
  latitude decimal(10, 8),
  longitude decimal(11, 8),
  notes text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS detector_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  profile_name text NOT NULL,
  ground_balance integer DEFAULT 50,
  sensitivity integer DEFAULT 75,
  discrimination integer DEFAULT 30,
  threshold integer DEFAULT 25,
  volume integer DEFAULT 70,
  is_default boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE detector_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE detector_finds ENABLE ROW LEVEL SECURITY;
ALTER TABLE detector_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sessions"
  ON detector_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own sessions"
  ON detector_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions"
  ON detector_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own sessions"
  ON detector_sessions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own finds"
  ON detector_finds FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own finds"
  ON detector_finds FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own finds"
  ON detector_finds FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own finds"
  ON detector_finds FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own settings"
  ON detector_settings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own settings"
  ON detector_settings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own settings"
  ON detector_settings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own settings"
  ON detector_settings FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);