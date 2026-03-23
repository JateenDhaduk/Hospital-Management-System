package com.hms.backend.controller;

import com.hms.backend.dto.InventoryItemDto;
import com.hms.backend.service.InventoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
@Tag(name = "Inventory Management", description = "Operations related to medical supplies and stock levels") // Better grouping
public class InventoryController {

    private final InventoryService inventoryService;

    @PostMapping
    @Operation(summary = "Add/Update Item", description = "Creates a new item or updates an existing one if the ID is provided.")
    public ResponseEntity<InventoryItemDto> addOrUpdateItem(@RequestBody InventoryItemDto dto) {
        return ResponseEntity.ok(inventoryService.addOrUpdateItem(dto));
    }

    @GetMapping
    @Operation(summary = "Get All Items", description = "Fetch the full list of medical supplies in the hospital.")
    public ResponseEntity<List<InventoryItemDto>> getAllItems() {
        return ResponseEntity.ok(inventoryService.getAllItems());
    }

    @GetMapping("/low-stock")
    @Operation(summary = "Get Low Stock", description = "Returns items where the current quantity is below the reorder level.")
    public ResponseEntity<List<InventoryItemDto>> getLowStockItems() {
        return ResponseEntity.ok(inventoryService.getLowStockItems());
    }

    @PutMapping("/{id}/update-stock")
    @Operation(summary = "Update Stock Quantity", description = "Adjusts stock (positive for additions, negative for usage).")
    public ResponseEntity<Void> updateStock(@PathVariable Long id, @RequestParam int quantityChange) {
        inventoryService.updateStock(id, quantityChange);
        return ResponseEntity.ok().build();
    }
}