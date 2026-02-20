package com.model.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.model.Entity.Product;
import com.model.repository.ProductRepository;

@Service
public class ProductService {
	
	@Autowired
    private ProductRepository productRepository;

    public Product saveProduct(Product product) {

        
        if (product.getImageUrl() != null) {
            product.setImageUrl(
                product.getImageUrl().replace(" ", "_")
            );
        }

        return productRepository.save(product);
    }
}


