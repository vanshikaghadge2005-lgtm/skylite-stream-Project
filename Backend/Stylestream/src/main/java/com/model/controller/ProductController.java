package com.model.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.model.Entity.Product;
import com.model.repository.ProductRepository;
import com.model.service.ProductService;

@CrossOrigin(origins = {
	    "http://localhost:5500",
	    "http://127.0.0.1:5500"
	}) 
@RestController
@RequestMapping("/api/products")
public class ProductController {

	private final ProductRepository productRepository;

    public ProductController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

@PostMapping
public Product addProduct(@RequestBody Product product) {

    // 👇 Image name clean (space -> underscore)
    if (product.getImageUrl() != null) {
        product.setImageUrl(
            product.getImageUrl().replace(" ", "_")
        );
    }

    return productRepository.save(product);
}
}


    


