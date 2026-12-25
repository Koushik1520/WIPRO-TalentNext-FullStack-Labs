package com.example.propertyservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.*;
@RestController @RequestMapping("/api/properties")
@CrossOrigin(origins="*")
public class PropertyController {
    @Autowired private PropertyRepository repo;
    @GetMapping public Page<Property> list(@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="10") int size){
        return repo.findByActiveTrueOrderByCreatedAtDesc(PageRequest.of(page,size));
    }
    @GetMapping("/{id}") public Property get(@PathVariable Long id){return repo.findById(id).orElse(null);}
    @PostMapping public Property create(@Valid @RequestBody Property p){return repo.save(p);}
    @PutMapping("/{id}") public Property update(@PathVariable Long id,@Valid @RequestBody Property p){p.setId(id);return repo.save(p);}
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id){repo.deleteById(id);}
    @GetMapping("/search") public List<Property> search(@RequestParam(required=false) String city,@RequestParam(required=false) String type,@RequestParam(required=false) String category,@RequestParam(required=false) Integer bhk){
        if(city!=null&&type!=null&&category!=null) return repo.findByCityAndCategoryAndTypeAndActiveTrue(city,category,type);
        if(city!=null&&type!=null) return repo.findByCityAndTypeAndActiveTrue(city,type);
        if(bhk!=null&&type!=null) return repo.findByBhkAndTypeAndActiveTrue(bhk,type);
        return repo.findByActiveTrueOrderByCreatedAtDesc(Pageable.unpaged()).getContent();
    }
    @GetMapping("/featured") public List<Property> featured(){return repo.findByFeaturedTrueAndActiveTrue();}
}
