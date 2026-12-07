/*
QUESTION:

In a healthcare application, two doctors open the same patient
record simultaneously.

Doctor A updates the patient's diagnosis and saves it.
At almost the same time, Doctor B updates the patient's
medication details using the old patient record.

Doctor B's update accidentally overwrites Doctor A's changes.

How would you prevent this data inconsistency?

INTERVIEW ANSWER:

I would implement optimistic locking using a version column.
Every update checks the existing version before saving.
If another doctor has already updated the record, the API
returns 409 Conflict instead of overwriting the latest data.
*/

// SQL table concept:
// patients(id, name, diagnosis, medication, version)

const updatePatient = async (req, res) => {
  const { diagnosis, medication, version } = req.body;
  const patientId = req.params.id;

  const [result] = await db.execute(
    `UPDATE patients
     SET diagnosis = ?, medication = ?, version = version + 1
     WHERE id = ? AND version = ?`,
    [diagnosis, medication, patientId, version]
  );

  if (result.affectedRows === 0) {
    return res.status(409).json({
      message: 'Patient record was modified. Refresh and try again.',
    });
  }

  res.json({ message: 'Patient updated successfully' });
};
