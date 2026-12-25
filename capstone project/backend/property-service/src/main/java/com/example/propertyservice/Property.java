package com.example.propertyservice;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
@Entity
public class Property {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String description;
    private String type; // SALE, RENT
    private String category; // APARTMENT, HOUSE, VILLA, PLOT
    private Integer bhk;
    private BigDecimal price;
    private BigDecimal area;
    private String city;
    private String locality;
    private String address;
    private String state;
    private String pincode;
    private Double latitude;
    private Double longitude;
    private String ownerName;
    private String ownerPhone;
    private String ownerEmail;
    private String imageUrl;
    private Boolean featured=false;
    private Boolean active=true;
    private LocalDateTime createdAt=LocalDateTime.now();
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getTitle(){return title;} public void setTitle(String title){this.title=title;}
    public String getDescription(){return description;} public void setDescription(String description){this.description=description;}
    public String getType(){return type;} public void setType(String type){this.type=type;}
    public String getCategory(){return category;} public void setCategory(String category){this.category=category;}
    public Integer getBhk(){return bhk;} public void setBhk(Integer bhk){this.bhk=bhk;}
    public BigDecimal getPrice(){return price;} public void setPrice(BigDecimal price){this.price=price;}
    public BigDecimal getArea(){return area;} public void setArea(BigDecimal area){this.area=area;}
    public String getCity(){return city;} public void setCity(String city){this.city=city;}
    public String getLocality(){return locality;} public void setLocality(String locality){this.locality=locality;}
    public String getAddress(){return address;} public void setAddress(String address){this.address=address;}
    public String getState(){return state;} public void setState(String state){this.state=state;}
    public String getPincode(){return pincode;} public void setPincode(String pincode){this.pincode=pincode;}
    public Double getLatitude(){return latitude;} public void setLatitude(Double latitude){this.latitude=latitude;}
    public Double getLongitude(){return longitude;} public void setLongitude(Double longitude){this.longitude=longitude;}
    public String getOwnerName(){return ownerName;} public void setOwnerName(String ownerName){this.ownerName=ownerName;}
    public String getOwnerPhone(){return ownerPhone;} public void setOwnerPhone(String ownerPhone){this.ownerPhone=ownerPhone;}
    public String getOwnerEmail(){return ownerEmail;} public void setOwnerEmail(String ownerEmail){this.ownerEmail=ownerEmail;}
    public String getImageUrl(){return imageUrl;} public void setImageUrl(String imageUrl){this.imageUrl=imageUrl;}
    public Boolean getFeatured(){return featured;} public void setFeatured(Boolean featured){this.featured=featured;}
    public Boolean getActive(){return active;} public void setActive(Boolean active){this.active=active;}
    public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime createdAt){this.createdAt=createdAt;}
}
