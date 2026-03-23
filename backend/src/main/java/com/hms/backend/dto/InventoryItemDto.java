package com.hms.backend.dto;

import lombok.Data;

@Data
public class InventoryItemDto {
    private Long id;
    private String itemName;
    private String category;
    private Integer quantity;
    private String unit;
    private Integer reorderLevel;
    private String supplierInfo;
}
