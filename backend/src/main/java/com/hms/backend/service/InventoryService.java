package com.hms.backend.service;

import com.hms.backend.dto.InventoryItemDto;
import com.hms.backend.entity.InventoryItem;
import com.hms.backend.repository.InventoryItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final InventoryItemRepository inventoryItemRepository;

    public InventoryItemDto addOrUpdateItem(InventoryItemDto dto) {
        InventoryItem item = dto.getId() != null ? 
                inventoryItemRepository.findById(dto.getId()).orElse(new InventoryItem()) : 
                new InventoryItem();

        item.setItemName(dto.getItemName());
        item.setCategory(dto.getCategory());
        item.setQuantity(dto.getQuantity());
        item.setUnit(dto.getUnit());
        item.setReorderLevel(dto.getReorderLevel());
        item.setSupplierInfo(dto.getSupplierInfo());

        return mapToDto(inventoryItemRepository.save(item));
    }

    public List<InventoryItemDto> getAllItems() {
        return inventoryItemRepository.findAll().stream()
                .map(this::mapToDto).collect(Collectors.toList());
    }

    public List<InventoryItemDto> getLowStockItems() {
        return inventoryItemRepository.findLowStockItems().stream()
                .map(this::mapToDto).collect(Collectors.toList());
    }

    public void updateStock(Long id, int quantityChange) {
        InventoryItem item = inventoryItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));
        
        int newQuantity = item.getQuantity() + quantityChange;
        if (newQuantity < 0) {
            throw new RuntimeException("Insufficient stock");
        }
        item.setQuantity(newQuantity);
        inventoryItemRepository.save(item);
    }

    private InventoryItemDto mapToDto(InventoryItem item) {
        InventoryItemDto dto = new InventoryItemDto();
        dto.setId(item.getId());
        dto.setItemName(item.getItemName());
        dto.setCategory(item.getCategory());
        dto.setQuantity(item.getQuantity());
        dto.setUnit(item.getUnit());
        dto.setReorderLevel(item.getReorderLevel());
        dto.setSupplierInfo(item.getSupplierInfo());
        return dto;
    }
}
