package com.example.propertyservice;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface PropertyRepository extends JpaRepository<Property,Long> {
    List<Property> findByCityAndTypeAndActiveTrue(String city,String type);
    List<Property> findByCityAndCategoryAndTypeAndActiveTrue(String city,String category,String type);
    List<Property> findByBhkAndTypeAndActiveTrue(Integer bhk,String type);
    List<Property> findByFeaturedTrueAndActiveTrue();
    List<Property> findByActiveTrueOrderByCreatedAtDesc();
}
