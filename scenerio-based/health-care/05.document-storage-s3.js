/*
QUESTION:

A laboratory application receives around 10,000 medical
reports in PDF format every day.

The team is considering storing all PDF files directly
inside MySQL.

Would you recommend this approach? How would you design
the file storage architecture?

INTERVIEW ANSWER:

I would store PDF files in AWS S3 instead of storing their
binary content in MySQL. MySQL would contain metadata such
as patient ID, file name and S3 object key. I would generate
pre-signed URLs for secure file access.
*/

// Example database metadata:
// id, patient_id, file_name, s3_key, created_at

const saveReportMetadata = async (req, res) => {
  const { patientId, fileName, s3Key } = req.body;

  await db.execute(
    `INSERT INTO medical_reports
     (patient_id, file_name, s3_key)
     VALUES (?, ?, ?)`,
    [patientId, fileName, s3Key]
  );

  res.json({ message: 'Report metadata saved' });
};
