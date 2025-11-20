/*
  # Add Tutor Authentication and Registration

  1. New Tables
    - `tutor_applications`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key -> auth.users)
      - `email` (text) - Email address
      - `full_name` (text) - Tutor's full name
      - `university` (text) - University affiliation
      - `degree` (text) - Degree/qualification
      - `years_experience` (integer) - Years of teaching experience
      - `hourly_rate` (numeric) - Hourly rate
      - `bio` (text) - Biography/description
      - `photo_url` (text) - Profile photo URL
      - `selected_subjects` (text[]) - Array of subject IDs
      - `status` (text) - Application status: pending, approved, rejected
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Modifications
    - Link existing tutors table to auth.users via user_id
    - Add verification_status to tutors table

  3. Security
    - Enable RLS on tutor_applications
    - Only authenticated users can view their own application
    - Tutors can update their own profile

  4. Important Notes
    - tutor_applications stores initial registration data
    - Once approved, data is migrated to tutors table
    - status tracks application progress
*/

CREATE TABLE IF NOT EXISTS tutor_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text NOT NULL,
  university text NOT NULL,
  degree text NOT NULL,
  years_experience integer DEFAULT 0,
  hourly_rate numeric(10, 2) NOT NULL,
  bio text NOT NULL,
  photo_url text,
  selected_subjects text[] DEFAULT ARRAY[]::text[],
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tutor_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tutors can view own application"
  ON tutor_applications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Tutors can update own application"
  ON tutor_applications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can create application"
  ON tutor_applications FOR INSERT
  TO public
  WITH CHECK (true);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'tutors' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE tutors ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'tutors' AND column_name = 'verification_status'
  ) THEN
    ALTER TABLE tutors ADD COLUMN verification_status text DEFAULT 'pending';
  END IF;
END $$;
