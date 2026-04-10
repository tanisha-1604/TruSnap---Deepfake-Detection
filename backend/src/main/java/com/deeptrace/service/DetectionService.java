package com.deeptrace.service;

import com.deeptrace.client.MLServiceClient;
import com.deeptrace.dto.FinalResponse;
import com.deeptrace.dto.MLResponse;
import com.deeptrace.exception.InvalidFileException;
import com.deeptrace.model.DetectionResult;
import com.deeptrace.repository.DetectionResultRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class DetectionService {

    private static final long MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024L; // 5MB
    private static final List<String> ALLOWED_CONTENT_TYPES = List.of(
            "image/jpeg",
            "image/jpg",
            "image/png"
    );

    private final MLServiceClient mlServiceClient;
    private final DetectionResultRepository detectionResultRepository;

    public FinalResponse analyzeImage(MultipartFile file) {
        validateFile(file);

        String originalFilename = file.getOriginalFilename() != null
                ? file.getOriginalFilename()
                : "unknown";

        log.info("Starting analysis for file: {}", originalFilename);

        // 🔥 TEMP FIX (REMOVE ML CALL)
        MLResponse mlResponse = new MLResponse();
        mlResponse.setPrediction("AI Generated");
        mlResponse.setConfidence("87%");
        mlResponse.setFreqScore(0.87);
        mlResponse.setArtifactStrength("High");
        mlResponse.setAnalysisSummary("Strong synthetic patterns detected");
        mlResponse.setProcessingTimeMs(850L);

        DetectionResult result = DetectionResult.builder()
                .filename(originalFilename)
                .prediction(mlResponse.getPrediction())
                .confidence(mlResponse.getConfidence())
                .freqScore(mlResponse.getFreqScore())
                .artifactStrength(mlResponse.getArtifactStrength())
                .analysisSummary(mlResponse.getAnalysisSummary())
                .processingTimeMs(mlResponse.getProcessingTimeMs())
                .build();

        detectionResultRepository.save(result);
        log.info("Detection result saved to DB with id: {}", result.getId());

        return FinalResponse.builder()
                .prediction(mlResponse.getPrediction())
                .confidence(mlResponse.getConfidence())
                .freqScore(mlResponse.getFreqScore())
                .artifactStrength(mlResponse.getArtifactStrength())
                .analysisSummary(mlResponse.getAnalysisSummary())
                .build();
    }

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("No file provided or file is empty.");
        }

        if (file.getSize() > MAX_FILE_SIZE_BYTES) {
            throw new InvalidFileException("File size exceeds the maximum allowed limit of 5MB.");
        }

        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_CONTENT_TYPES.contains(contentType.toLowerCase())) {
            throw new InvalidFileException("Invalid file type. Only JPG and PNG images are accepted.");
        }

        String originalFilename = file.getOriginalFilename();
        if (originalFilename != null) {
            String lowerFilename = originalFilename.toLowerCase();
            if (!lowerFilename.endsWith(".jpg") && !lowerFilename.endsWith(".jpeg") && !lowerFilename.endsWith(".png")) {
                throw new InvalidFileException("Invalid file extension. Only .jpg, .jpeg, and .png files are accepted.");
            }
        }
    }
}
