package com.deeptrace.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinalResponse {

    @JsonProperty("prediction")
    private String prediction;

    @JsonProperty("confidence")
    private String confidence;

    @JsonProperty("freq_score")
    private Double freqScore;

    @JsonProperty("artifact_strength")
    private String artifactStrength;

    @JsonProperty("analysis_summary")
    private String analysisSummary;
}
