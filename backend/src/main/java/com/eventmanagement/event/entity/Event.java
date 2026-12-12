package com.eventmanagement.event.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.time.OffsetDateTime;

@Entity
@Table(name="events")
@EntityListeners(AuditingEntityListener.class)
public class Event {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    @Column(nullable=false, length=100)
    private String titulo;
    @Column(nullable=false, length=1000)
    private String descricao;

    @Column(name= "event_date",nullable=false, length=200)
    private OffsetDateTime dataHora;

    @Column(nullable=false, length=200)
    private String local;

    @Column(nullable=false)
    private boolean deletado;

    @CreatedDate
    @Column(name="creat_at",nullable=false, updatable = false)
    private Instant creatAt;

    @LastModifiedDate
    @Column(name = "update_at", nullable = false)
    private Instant updateAt;


    public Event() {
    }

    public Event(String titulo, String descricao, OffsetDateTime dataHora, String local) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataHora = dataHora;
        this.local = local;
    }

    public void setUpdate(String titulo, String descricao, OffsetDateTime dataHora, String local) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataHora = dataHora;
        this.local = local;
    }
    public void setDeletado(boolean deletado) {
        this.deletado = deletado;
    }

    public Long getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public OffsetDateTime getDataHora() {
        return dataHora;
    }

    public String getLocal() {
        return local;
    }

    public boolean isDeletado() {
        return deletado;
    }

    public Instant getCreatAt() {
        return creatAt;
    }

    public Instant getUpdateAt() {
        return updateAt;
    }
}
