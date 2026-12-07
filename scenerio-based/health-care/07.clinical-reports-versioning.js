/*
QUESTION:

A researcher submits a clinical trial report.
Later, they discover that some submitted information
was incorrect.

The researcher wants to correct the information.
However, the organization must preserve the original
submitted report for compliance and auditing.

Would you directly update the existing database record?

INTERVIEW ANSWER:

No. I would maintain version history instead of overwriting
the submitted report. Each correction would create a new
version containing the previous version reference, correction
reason, user ID and timestamp, subject to the approval process.
*/

// Example version creation

const createReportVersion = async (req, res) => {
  const { reportId, correctedData, reason } = req.body;

  const [latest] = await db.execute(
    `SELECT version
     FROM clinical_reports
     WHERE report_id = ?
     ORDER BY version DESC
     LIMIT 1`,
    [reportId]
  );

  const nextVersion = (latest[0]?.version || 0) + 1;

  await db.execute(
    `INSERT INTO clinical_reports
     (report_id, version, report_data, correction_reason, created_by)
     VALUES (?, ?, ?, ?, ?)`,
    [reportId, nextVersion, JSON.stringify(correctedData), reason, req.user.id]
  );

  res.json({
    message: 'New report version created',
    version: nextVersion,
  });
};
