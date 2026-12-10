package deepdiverepo.backend.dto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import deepdiverepo.backend.entity.MessageRole;

public record ChatMessageResponse(
    UUID id,
    MessageRole role,
    String content,
    List<CitationDto> citations,
    Instant createdAt
) {}
