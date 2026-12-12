package com.eventmanagement.event.exception;

public class EventNotFoundException extends RuntimeException {
    public EventNotFoundException(Long id) {
        super("Evento não encontrado! Id: " + id);
    }
}
