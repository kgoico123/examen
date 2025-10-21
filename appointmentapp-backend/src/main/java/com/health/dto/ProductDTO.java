package com.health.dto;

import java.time.LocalDate;

import com.health.model.Category;
import com.health.model.Family;
import com.health.model.Laboratory;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {
    private Integer idProduct;

    @NotNull
    private String name;

    @NotNull
    private String description;

    @NotNull
    private String presentation;

    private Double unitPrice;

    @NotNull
    private Integer stock;

    private LocalDate expired;

    @NotNull
    private Category category;

    @NotNull
    private Family family;

    @NotNull
    private Laboratory laboratory;
}
