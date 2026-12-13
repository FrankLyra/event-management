package com.eventmanagement.event.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.OffsetDateTime;

public record EventRequest(
        @NotBlank(message = "Título é obrigatório")
        @Size(max = 100, message = "O campo título não pode exceder 100 carateres")
        String titulo,

        @NotBlank(message = "Descrição é obrigatório")
        @Size(max = 1000, message = "O campo descrição não pode exceder 1000 caracteres")
        String descricao,

        @NotNull(message = "Data do evento é obrigatório")
        @FutureOrPresent(message = "O campo data do evento não pode estar no passado")
        OffsetDateTime dataHora,

        @NotBlank(message = "Local do evento é obrigatório")
        @Size(max = 200, message = "O campo localização não pode exceder 200caracteres")
        String local



) {
}
