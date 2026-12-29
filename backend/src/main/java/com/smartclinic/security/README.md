# Security implementation notes

JWT issuance and signature validation utilities are present in `TokenService`. Before production or final MCA demonstration, add Spring Security filter-chain integration, role/authority claims, password hashing with BCrypt, and protected route rules. The starter controllers currently demonstrate token validation on selected endpoints; this is not yet a complete production security boundary.
