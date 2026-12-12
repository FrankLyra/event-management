package com.eventmanagement.event.repository;

import com.eventmanagement.event.entity.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EventRepository extends JpaRepository<Event, Long> {
    Page<Event> findAllByDeletadoFalse(Pageable pageable);
    Optional<Event> findByIdAndDeletadoFalse(Long id);

    List<Event> id(Long id);
}
