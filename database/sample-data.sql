USE smart_clinic;
INSERT INTO doctors(full_name,email,specialty,phone,qualification,available_times) VALUES
('Dr. Asha Rao','asha.rao@clinic.test','Cardiology','9000000001','MBBS, MD','09:00,10:00,11:00'),
('Dr. Vikram Sen','vikram.sen@clinic.test','Dermatology','9000000002','MBBS, MD','10:00,11:00,14:00'),
('Dr. Meera Iyer','meera.iyer@clinic.test','Pediatrics','9000000003','MBBS, DCH','09:30,12:00,15:00');
INSERT INTO patients(full_name,email,phone,age,gender) VALUES
('Aarav Kumar','aarav@example.test','9100000001',24,'Male'),('Diya Sharma','diya@example.test','9100000002',29,'Female'),('Ishaan Reddy','ishaan@example.test','9100000003',35,'Male'),('Ananya Das','ananya@example.test','9100000004',22,'Female'),('Kabir Patel','kabir@example.test','9100000005',41,'Male');
