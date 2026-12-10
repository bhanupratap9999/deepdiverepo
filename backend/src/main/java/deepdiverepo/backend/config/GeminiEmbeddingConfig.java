package deepdiverepo.backend.config;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.ai.document.Document;
import org.springframework.ai.embedding.Embedding;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.ai.embedding.EmbeddingRequest;
import org.springframework.ai.embedding.EmbeddingResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.http.MediaType;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

@Configuration
public class GeminiEmbeddingConfig {

    @Bean
    @Primary
    public EmbeddingModel geminiEmbeddingModel(
            RestClient.Builder restClientBuilder,
            @Value("${spring.ai.openai.api-key}") String apiKey,
            @Value("${spring.ai.vectorstore.pgvector.dimensions:1536}") int dimensions) {

        RestClient restClient = restClientBuilder
                .baseUrl("https://generativelanguage.googleapis.com")
                .build();

        return new EmbeddingModel() {
            @Override
            public EmbeddingResponse call(EmbeddingRequest request) {
                List<String> texts = request.getInstructions();
                List<Map<String, Object>> requests = texts.stream()
                        .map(text -> Map.<String, Object>of(
                                "model", "models/gemini-embedding-001",
                                "content", Map.of("parts", List.of(Map.of("text", text))),
                                "outputDimensionality", dimensions
                        ))
                        .toList();

                Map<String, Object> body = postWithRetry(restClient, apiKey, requests);

                @SuppressWarnings("unchecked")
                List<Map<String, Object>> rawEmbeddings = body == null
                        ? List.of()
                        : (List<Map<String, Object>>) body.get("embeddings");

                List<Embedding> embeddings = new ArrayList<>(rawEmbeddings.size());
                for (int i = 0; i < rawEmbeddings.size(); i++) {
                    @SuppressWarnings("unchecked")
                    List<Number> values = (List<Number>) rawEmbeddings.get(i).get("values");
                    float[] vector = new float[values.size()];
                    for (int j = 0; j < values.size(); j++) {
                        vector[j] = values.get(j).floatValue();
                    }
                    embeddings.add(new Embedding(vector, i));
                }

                return new EmbeddingResponse(embeddings);
            }

            @Override
            public float[] embed(Document document) {
                return call(new EmbeddingRequest(List.of(document.getText()), null))
                        .getResults()
                        .get(0)
                        .getOutput();
            }
        };
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> postWithRetry(
            RestClient restClient,
            String apiKey,
            List<Map<String, Object>> requests) {
        int maxAttempts = 4;
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return restClient.post()
                        .uri("/v1beta/models/gemini-embedding-001:batchEmbedContents?key={key}", apiKey)
                        .contentType(MediaType.APPLICATION_JSON)
                        .body(Map.of("requests", requests))
                        .retrieve()
                        .body(Map.class);
            } catch (HttpClientErrorException.TooManyRequests e) {
                if (attempt == maxAttempts) {
                    throw e;
                }
                try {
                    Thread.sleep(attempt == 1 ? 15_000L : 60_000L);
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                    throw e;
                }
            }
        }
        return Map.of();
    }
}
