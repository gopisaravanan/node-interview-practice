/*
QUESTION:

A research application contains 10,000 clinical research
documents.

Researchers don't want to search documents manually.
Instead, they want to ask questions such as:
"What are the reported side effects of this medicine?"

How would you implement this using Generative AI?

INTERVIEW ANSWER:

I would implement Retrieval-Augmented Generation (RAG).
I would extract document text, split it into chunks, generate
embeddings and store them in a vector database. For each
question, I would retrieve relevant chunks and pass them
to the LLM to generate a grounded answer with references.
*/

// Simplified RAG flow using pseudocode-style service methods

async function answerResearchQuestion(question) {
  // Convert user question into an embedding
  const queryEmbedding = await embeddingService.create(question);

  // Retrieve relevant document chunks
  const documents = await vectorDB.search(queryEmbedding, {
    topK: 5,
  });

  // Build context from retrieved documents
  const context = documents.map((doc) => doc.text).join('\n');

  // Generate an answer using the retrieved context
  const answer = await llm.generate({
    question,
    context,
  });

  return {
    answer,
    sources: documents.map((doc) => doc.metadata),
  };
}
