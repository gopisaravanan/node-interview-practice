/*
QUESTION:

A doctor accidentally modifies a patient's medical history.
The hospital administrator wants to identify who made the
change, what the previous value was, what the new value is,
and when the change happened.

How would you implement this?

INTERVIEW ANSWER:

I would maintain an audit log for every important modification.
It would capture the user ID, record ID, previous value,
new value and timestamp. The audit history should be preserved
rather than overwritten.
*/

// Example audit log insertion

const updateDiagnosis = async (req, res) => {
  const { diagnosis } = req.body;
  const patientId = req.params.id;

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      'SELECT diagnosis FROM patients WHERE id = ? FOR UPDATE',
      [patientId]
    );

    if (!rows.length) {
      await connection.rollback();
      return res.status(404).json({ message: 'Patient not found' });
    }

    const oldDiagnosis = rows[0].diagnosis;

    await connection.execute('UPDATE patients SET diagnosis = ? WHERE id = ?', [
      diagnosis,
      patientId,
    ]);

    await connection.execute(
      `INSERT INTO audit_logs
       (user_id, record_id, old_value, new_value, action, created_at)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [req.user.id, patientId, oldDiagnosis, diagnosis, 'UPDATE']
    );

    await connection.commit();

    res.json({ message: 'Diagnosis updated' });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: 'Update failed' });
  } finally {
    connection.release();
  }
};
