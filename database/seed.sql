-- Kap po kap: seed data (test data only)
-- Import AFTER schema.sql

SET NAMES utf8mb4;

-- Users (all test accounts use the password: test1234)
INSERT INTO users (id, full_name, email, password_hash, role) VALUES
(1, 'Admin User',   'admin@kappokap.ba',  '$2b$10$SA38xa4sSQ01s4bjg/PHi.fstIJxcOofC5PYJkVtTyDw3NiMI3P2u', 'admin'),
(2, 'Amar Hodzic',  'amar@example.com',   '$2b$10$SA38xa4sSQ01s4bjg/PHi.fstIJxcOofC5PYJkVtTyDw3NiMI3P2u', 'user'),
(3, 'Lejla Kovac',  'lejla@example.com',  '$2b$10$SA38xa4sSQ01s4bjg/PHi.fstIJxcOofC5PYJkVtTyDw3NiMI3P2u', 'user'),
(4, 'Emir Begic',   'emir@example.com',   '$2b$10$SA38xa4sSQ01s4bjg/PHi.fstIJxcOofC5PYJkVtTyDw3NiMI3P2u', 'user'),
(5, 'Sara Mujic',   'sara@example.com',   '$2b$10$SA38xa4sSQ01s4bjg/PHi.fstIJxcOofC5PYJkVtTyDw3NiMI3P2u', 'user');

-- Donor profiles (users 2, 3, 4 are donors)
INSERT INTO donor_profiles (user_id, blood_type, city, last_donation_date) VALUES
(2, 'A+',  'Travnik', '2026-06-01'),   -- can donate (long ago)
(3, 'O+',  'Travnik', NULL),           -- never donated, can donate
(4, 'B+',  'Zenica',  '2026-11-20');   -- donated recently, must wait

-- Appeals in different statuses
-- Appeals in different statuses
INSERT INTO appeals (id, user_id, blood_type, city, hospital, urgency, deadline, description, phone, status) VALUES
(1, 5, 'A+',  'Travnik', 'Opca bolnica Travnik',  'high',   '2026-12-31', 'Urgent surgery, need A+ donors.',  '061111222', 'approved'),
(2, 5, 'O+',  'Travnik', 'Opca bolnica Travnik',  'medium', '2026-12-28', 'Planned operation next week.',     '061111222', 'approved'),
(3, 4, 'B+',  'Zenica',  'Kantonalna bolnica',    'low',    '2026-12-30', 'Regular need for B+.',             '062333444', 'pending'),
(4, 4, 'AB-', 'Novi Travnik', 'Dom zdravlja',     'high',   '2026-12-25', 'Waiting for admin review.',        '062333444', 'pending'),
(5, 5, 'O-',  'Travnik', 'Opca bolnica Travnik',  'high',   '2026-12-20', 'Fake looking appeal.',             '061999000', 'rejected'),
(6, 4, 'A-',  'Zenica',  'Kantonalna bolnica',    'medium', '2026-12-10', 'Already fulfilled.',               '062333444', 'closed'),
(7, 5, 'B-',  'Sarajevo',   'UKC Sarajevo',         'high',   '2026-12-29', 'Urgent need for B- donors.', '061555666', 'approved'),
(8, 5, 'A+',  'Mostar',     'SKB Mostar',           'medium', '2026-12-27', 'Planned surgery.',           '061555666', 'approved'),
(9, 5, 'O+',  'Banja Luka', 'UKC Republike Srpske', 'low',    '2026-12-31', 'Regular need.',              '061555666', 'approved'),
(10, 5, 'AB+', 'Tuzla',     'UKC Tuzla',            'medium', '2026-12-26', 'Waiting for review.',        '061555666', 'pending');

-- One example response: donor 2 responded to appeal 1
INSERT INTO responses (appeal_id, donor_id) VALUES (1, 2);