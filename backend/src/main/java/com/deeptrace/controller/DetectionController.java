package com.deeptrace.controller;

import com.deeptrace.dto.FinalResponse;
import com.deeptrace.service.DetectionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Slf4j

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class DetectionController {

    private final DetectionService detectionService;

    @PostMapping(value = "/analyze", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<FinalResponse> analyze(
        @RequestParam(value = "file", required = false) MultipartFile file) {

    if (file == null || file.isEmpty()) {
        throw new RuntimeException("File not received properly");
    }

    return ResponseEntity.ok(detectionService.analyzeImage(file));
}
}
