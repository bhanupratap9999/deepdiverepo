package deepdiverepo.backend.services.ai;

import java.util.List;

import deepdiverepo.backend.dto.CitationDto;

public record RetrievedContext(
        List<CitationDto> citations,
        String contextText) {
}