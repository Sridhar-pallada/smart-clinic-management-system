# MySQL Schema Design

The relational model has five core tables: `admins`, `doctors`, `patients`, `appointments`, and `prescriptions`. The executable DDL and foreign-key definitions are in `database/schema.sql`.

- `doctors.id` is referenced by `appointments.doctor_id` (one doctor to many appointments).
- `patients.id` is referenced by `appointments.patient_id` (one patient to many appointments).
- `appointments.id` is referenced by `prescriptions.appointment_id` (one appointment can have multiple prescription records).
- A unique constraint on `(doctor_id, appointment_time)` prevents double-booking the same doctor/time.

The NoSQL design can be documented separately if the course lab specifies a particular NoSQL engine or collection format; the supplied screenshots do not name one.
