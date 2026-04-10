package com.deeptrace.client;

import com.deeptrace.dto.MLResponse;
import com.deeptrace.exception.MLServiceException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientRequestException;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.io.IOException;
import java.time.Duration;

@Slf4j
@Component
@RequiredArgsConstructor
public class MLServiceClient {

    private final WebClient mlWebClient;

    public MLResponse detect(MultipartFile file) {
        log.info("Sending file: {}", file.getOriginalFilename());
            
        try {
            byte[] fileBytes = file.getBytes();
            String originalFilename = file.getOriginalFilename() != null
                    ? file.getOriginalFilename()
                    : "image.jpg";
            String contentType = file.getContentType() != null
                    ? file.getContentType()
                    : MediaType.IMAGE_JPEG_VALUE;

            MultipartBodyBuilder bodyBuilder = new MultipartBodyBuilder();
            bodyBuilder.part("file", new ByteArrayResource(fileBytes) {
                @Override
                public String getFilename() {
                    return originalFilename;
                }
            }).contentType(MediaType.parseMediaType(contentType));

            MLResponse response = mlWebClient.post()
                    .uri("/detect")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(BodyInserters.fromMultipartData(bodyBuilder.build()))
                    .retrieve()
                    .bodyToMono(MLResponse.class)
                    .timeout(Duration.ofSeconds(10))
                    .block();

            if (response.getPrediction() == null || response.getConfidence() == null) {
                throw new MLServiceException("Invalid ML response received.");
            }

            log.debug("ML API response received: prediction={}, confidence={}", response.getPrediction(), response.getConfidence());
            return response;

        } catch (IOException ex) {
            throw new MLServiceException("Failed to read uploaded file bytes.", ex);
        } catch (WebClientResponseException ex) {
            log.error("ML API HTTP error: status={}, body={}", ex.getStatusCode(), ex.getResponseBodyAsString());
            throw new MLServiceException("ML API error: " + ex.getStatusCode() + " - " + ex.getResponseBodyAsString(), ex);
        } catch (WebClientRequestException ex) {
            log.error("ML API connection error: {}", ex.getMessage());
            throw new MLServiceException("Unable to reach ML service. Please ensure it is running on port 8000.", ex);
        } catch (Exception ex) {
            // MUST re-throw MLServiceException — don't double-wrap it
            if (ex instanceof MLServiceException mse) throw mse;
            if (ex.getCause() instanceof java.util.concurrent.TimeoutException
              || ex instanceof java.util.concurrent.TimeoutException) {
              throw new MLServiceException("ML service timed out after 10 seconds.", ex);
            }
            throw new MLServiceException("Unexpected error while calling ML service: " + ex.getMessage(), ex);
        }
    }
}
