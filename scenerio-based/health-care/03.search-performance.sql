/*
QUESTION:

A hospital application contains more than one million patient
records. When receptionists search for a patient by name,
the API takes around five seconds to return results.

The React frontend also sends an API request on every keystroke.

How would you improve the search performance?

INTERVIEW ANSWER:

I would analyze the SQL query using EXPLAIN and add suitable
indexes. I would implement server-side pagination and debounce
the React search input to reduce unnecessary API requests.
*/

-- Add an index for searching by patient name
CREATE INDEX idx_patient_name
ON patients(patient_name);

-- Paginated search
SELECT id, patient_name, date_of_birth
FROM patients
WHERE patient_name LIKE 'Arun%'
ORDER BY patient_name
LIMIT 20 OFFSET 0;