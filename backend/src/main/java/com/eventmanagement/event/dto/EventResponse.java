package com.eventmanagement.event.dto;

import java.time.Instant;
import java.time.OffsetDateTime;

public record EventResponse(
        Long id,
        String titulo,
        String descricao,
        OffsetDateTime dataHora,
        String local,
        Instant createdAt,
        Instant updatedAt
) {
}
