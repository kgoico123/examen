package com.health.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CategoryDTO {
    private Integer idCategory;

    @NotNull
    @Size(min = 3, max = 70)
    private String name;

    @NotNull
    @Size(min = 3, max = 150)
    private String description;
}
