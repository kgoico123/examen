package com.health.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LaboratoryDTO {
	private Integer idLaboratory;

	@NotNull
	@Size(min = 3, max = 70)
	private String name;

	@NotNull
	@Size(min = 3, max = 150)
	private String address;

	@NotNull
	@Pattern(regexp = "[0-9]+")
	private String phone;

	@Email
	private String email;
}
