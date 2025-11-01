CREATE SCHEMA IF NOT EXISTS `tasks` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci ;
USE `tasks` ;
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(255),
    tag_id INT,
    status_id INT,
    priority DECIMAL(5,2),
    due_date DATE,
    FOREIGN KEY (tag_id) REFERENCES tags(id),
    FOREIGN KEY (status_id) REFERENCES statuses(id)
);
CREATE TABLE tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);
CREATE TABLE statuses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name ENUM('todo', 'in-progress', 'done') NOT NULL UNIQUE
);
INSERT INTO tags (name) VALUES
('design'),
('backend'),
('database'),
('testing'),
('frontend'),
('devops'),
('security');
INSERT INTO statuses (name) VALUES
('todo'),
('in-progress'),
('done');
INSERT INTO tasks (title, description, tag_id, status_id, priority, due_date) VALUES
('ออกแบบ UI หน้าแรก', 'ออกแบบ layout และเลือกสีหลักของแอป', 1, 2, 4.50, '2025-06-10'),
('เขียน API login', 'สร้าง endpoint สำหรับเข้าสู่ระบบ', 2, 1, 5.00, '2025-06-07'),
('วางโครงฐานข้อมูล', 'สร้าง schema และตารางเริ่มต้น', 3, 3, 4.00, '2025-05-28'),
('ทดสอบระบบ register', 'เขียน test case สำหรับการสมัครสมาชิก', 4, 1, 3.50, '2025-06-08'),
('เชื่อมต่อ front-end กับ API', 'ใช้ fetch/axios ในหน้า login', 5, 2, 4.80, '2025-06-09'),
('เขียนระบบ reset password', 'ให้ผู้ใช้สามารถรีเซ็ตรหัสผ่านได้ผ่านอีเมล', 2, 1, 3.20, '2025-06-15'),
('ตั้งค่า CI/CD pipeline', 'ใช้ GitHub Actions สำหรับ auto deploy', 6, 1, 2.50, '2025-06-20'),
('สร้างหน้าโปรไฟล์ผู้ใช้', 'ให้ผู้ใช้แก้ไขข้อมูลส่วนตัวได้', 5, 1, 4.00, '2025-06-12'),
('วางแผน UX สำหรับ onboarding', 'คิด flow การใช้งานครั้งแรกของผู้ใช้', 1, 3, 3.00, '2025-05-30'),
('ตรวจสอบ security login', 'ป้องกัน brute-force และ SQL injection', 7, 2, 5.00, '2025-06-11');