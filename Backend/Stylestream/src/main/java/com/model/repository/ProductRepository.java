package com.model.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.model.Entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
} 
