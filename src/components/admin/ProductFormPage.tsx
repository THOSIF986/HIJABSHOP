import React, { useState, useEffect, ChangeEvent } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { toast } from 'sonner';
import { Upload, X, Plus, ArrowLeft, Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { compressImage, validateImage } from '../../utils/imageUtils';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  colors: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isDealOfDay?: boolean;
  isNewArrival?: boolean;
  discount?: number;
  inStock?: boolean;
  description?: string;
  // Color-specific images
  colorImages?: {
    [color: string]: {
      mainImage: string;
      galleryImages: string[];
    };
  };
}

// Define the updated category structure
const CATEGORIES = [
  {
    name: "cotton",
    subcategories: [
      "Texture cotton",
      "Premium cotton",
      "Pure cotton Hijabs",
      "Crinkled cotton hijabs"
    ]
  },
  {
    name: "Georgette",
    subcategories: [
      "Bushrah classic georgette",
      "Lureva luxe georgette",
      "Tiedye print georgette"
    ]
  },
  {
    name: "Party wear",
    subcategories: [
      "Noor velvet",
      "Shimmer hijabs",
      "Elysia glam",
      "Luxury hijabs",
      "Dazzura hijabs"
    ]
  },
  {
    name: "Jersey",
    subcategories: [
      "Textured jersey",
      "Aura flex",
      "Easelyn collection",
      "Ribbed jersey",
      "Jersey lixe drapes",
      "Luxe ease"
    ]
  },
  {
    name: "Chiffon",
    subcategories: [
      "Basic chiffon",
      "Feathra flow",
      "Etolie chiffon",
      "Aviya chiffon"
    ]
  },
  {
    name: "Satin",
    subcategories: [
      "Aurielle satin",
      "Silk satin",
      "Muna satin",
      "Miraya luxe",
      "Opulenza satin"
    ]
  }
];

interface ColorVariant {
  id: string;
  name: string;
  hexCode: string;
  mainImage: string;
  galleryImages: string[];
}

interface ProductFormPageProps {
  product?: Product | null;
  onBack: () => void;
  onSave: () => void;
}

export default function ProductFormPage({ product, onBack, onSave }: ProductFormPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    mainCategory: '',
    subCategory: '',
    description: '',
    discount: '',
    isNew: false,
    isBestSeller: false,
    isDealOfDay: false,
    isNewArrival: false,
    inStock: true,
  });
  const [colorVariants, setColorVariants] = useState<ColorVariant[]>([
    { id: Date.now().toString(), name: '', hexCode: '', mainImage: '', galleryImages: [] }
  ]);
  const [subcategoryOptions, setSubcategoryOptions] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (product) {
      // Extract main category and subcategory from the product's category field
      // Handle both formats: "Main Category > Sub Category" and just "Main Category"
      let mainCategory = '';
      let subCategory = '';
      
      if (product.category.includes(' > ')) {
        const parts = product.category.split(' > ');
        mainCategory = parts[0];
        subCategory = parts[1];
      } else {
        mainCategory = product.category;
      }
      
      setFormData({
        name: product.name,
        price: product.price.toString(),
        originalPrice: product.originalPrice?.toString() || '',
        mainCategory,
        subCategory,
        description: product.description || '',
        discount: product.discount?.toString() || '',
        isNew: product.isNew || false,
        isBestSeller: product.isBestSeller || false,
        isDealOfDay: product.isDealOfDay || false,
        isNewArrival: product.isNewArrival || false,
        inStock: product.inStock !== undefined ? product.inStock : true,
      });
      
      // Initialize color variants
      if (product.colors && product.colors.length > 0) {
        const variants: ColorVariant[] = product.colors.map((color, index) => {
          // Try to extract color name from hex code or use generic name
          const colorName = color.startsWith('#') ? `Color ${index + 1}` : color;
          
          // Check if we have color-specific images for this color
          if (product.colorImages && product.colorImages[color]) {
            return {
              id: Date.now().toString() + index,
              name: colorName,
              hexCode: color.startsWith('#') ? color : '',
              mainImage: product.colorImages[color].mainImage,
              galleryImages: product.colorImages[color].galleryImages,
            };
          } else {
            // Fallback to general images if no color-specific images
            return {
              id: Date.now().toString() + index,
              name: colorName,
              hexCode: color.startsWith('#') ? color : '',
              mainImage: index === 0 ? product.image : '',
              galleryImages: index === 0 ? (product.images || []) : [],
            };
          }
        });
        setColorVariants(variants);
      }
      
      // Set subcategory options based on the main category
      const category = CATEGORIES.find(cat => cat.name === mainCategory);
      if (category) {
        setSubcategoryOptions(category.subcategories);
      }
    }
  }, [product]);

  const handleMainCategoryChange = (value: string) => {
    setFormData({ 
      ...formData, 
      mainCategory: value,
      subCategory: '' // Reset subcategory when main category changes
    });
    
    // Update subcategory options based on selected main category
    const category = CATEGORIES.find(cat => cat.name === value);
    if (category) {
      setSubcategoryOptions(category.subcategories);
    } else {
      setSubcategoryOptions([]);
    }
  };

  const handleSubCategoryChange = (value: string) => {
    setFormData({ ...formData, subCategory: value });
  };

  const handleAddColorVariant = () => {
    setColorVariants([
      ...colorVariants,
      { id: Date.now().toString(), name: '', hexCode: '', mainImage: '', galleryImages: [] }
    ]);
  };

  const handleRemoveColorVariant = (id: string) => {
    if (colorVariants.length <= 1) {
      toast.error('At least one color variant is required');
      return;
    }
    setColorVariants(colorVariants.filter(variant => variant.id !== id));
  };

  const handleColorVariantChange = (id: string, field: keyof ColorVariant, value: string | string[]) => {
    setColorVariants(colorVariants.map(variant => 
      variant.id === id 
        ? { ...variant, [field]: value } 
        : variant
    ));
  };

  const handleFileUpload = async (id: string, type: 'main' | 'gallery', e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate the image with 50MB limit
    const validation = validateImage(file, 50);
    if (!validation.isValid) {
      toast.error(validation.errorMessage || 'Invalid image');
      return;
    }

    try {
      // Compress the image to reduce size while maintaining quality
      // Use higher quality for main images, lower for gallery images
      const quality = type === 'main' ? 0.85 : 0.8;
      const maxWidth = type === 'main' ? 1920 : 1200;
      const compressedImage = await compressImage(file, quality, maxWidth);
      
      if (type === 'main') {
        handleColorVariantChange(id, 'mainImage', compressedImage);
      } else {
        const variant = colorVariants.find(v => v.id === id);
        if (variant) {
          handleColorVariantChange(id, 'galleryImages', [...variant.galleryImages, compressedImage]);
        }
      }
      
      toast.success('Image uploaded successfully');
      // Clear the input to allow re-uploading the same file
      e.target.value = '';
    } catch (error) {
      console.error('Error processing image:', error);
      toast.error('Failed to process image');
    }
  };

  const handleRemoveGalleryImage = (id: string, index: number) => {
    const variant = colorVariants.find(v => v.id === id);
    if (variant) {
      const newGalleryImages = variant.galleryImages.filter((_, i) => i !== index);
      handleColorVariantChange(id, 'galleryImages', newGalleryImages);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate that each color variant has a name
      const hasEmptyNames = colorVariants.some(variant => !variant.name.trim());
      if (hasEmptyNames) {
        toast.error('Please provide names for all color variants');
        setIsSubmitting(false);
        return;
      }

      // Validate that each color variant has a main image
      const hasEmptyImages = colorVariants.some(variant => !variant.mainImage);
      if (hasEmptyImages) {
        toast.error('Please upload a main image for all color variants');
        setIsSubmitting(false);
        return;
      }

      // Combine main category and subcategory for the product data
      const category = formData.subCategory 
        ? `${formData.mainCategory} > ${formData.subCategory}` 
        : formData.mainCategory;

      // Prepare color images data
      const colorImages: { [key: string]: { mainImage: string; galleryImages: string[] } } = {};
      const colors: string[] = [];
      
      colorVariants.forEach(variant => {
        // Use hex code if available, otherwise use name
        const colorKey = variant.hexCode || variant.name;
        colors.push(colorKey);
        
        // Only store color images if they exist
        if (variant.mainImage || variant.galleryImages.length > 0) {
          colorImages[colorKey] = {
            mainImage: variant.mainImage,
            galleryImages: variant.galleryImages
          };
        }
      });

      const productData = {
        name: formData.name,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
        image: colorVariants[0]?.mainImage || '', // Fallback to first variant's main image
        images: colorVariants[0]?.galleryImages || [], // Fallback to first variant's gallery images
        category,
        colors,
        description: formData.description,
        discount: formData.discount ? parseFloat(formData.discount) : undefined,
        isNew: formData.isNew,
        isBestSeller: formData.isBestSeller,
        isDealOfDay: formData.isDealOfDay,
        isNewArrival: formData.isNewArrival,
        inStock: formData.inStock,
        colorImages: Object.keys(colorImages).length > 0 ? colorImages : undefined,
      };

      // Save to localStorage instead of Supabase
      const PRODUCTS_KEY = 'products';
      let updatedProducts = [];
      
      if (product) {
        // Update existing product
        const storedProducts = localStorage.getItem(PRODUCTS_KEY);
        const products = storedProducts ? JSON.parse(storedProducts) : [];
        updatedProducts = products.map((p: any) => 
          p.id === product.id 
            ? { ...p, ...productData, id: product.id, updatedAt: new Date().toISOString() } 
            : p
        );
      } else {
        // Create new product
        const storedProducts = localStorage.getItem(PRODUCTS_KEY);
        const products = storedProducts ? JSON.parse(storedProducts) : [];
        const newProduct = {
          ...productData,
          id: `product-${Date.now()}`,
          createdAt: new Date().toISOString()
        };
        updatedProducts = [...products, newProduct];
      }
      
      // Save to localStorage
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(updatedProducts));
      
      toast.success(product ? 'Product updated successfully' : 'Product created successfully');
      onSave();
    } catch (error: any) {
      console.error('Error saving product:', error);
      toast.error(`Error saving product: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-2xl font-bold">
          {product ? 'Edit Product' : 'Add New Product'}
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price (₹) *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="originalPrice">Original Price (Optional)</Label>
                    <Input
                      id="originalPrice"
                      type="number"
                      step="0.01"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Select 
                      value={formData.mainCategory} 
                      onValueChange={handleMainCategoryChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select main category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((category) => (
                          <SelectItem key={category.name} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Select 
                      value={formData.subCategory} 
                      onValueChange={handleSubCategoryChange}
                      disabled={!formData.mainCategory}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={formData.mainCategory ? "Select subcategory" : "Select main category first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {subcategoryOptions.map((subcategory) => (
                          <SelectItem key={subcategory} value={subcategory}>
                            {subcategory}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="discount">Discount (%)</Label>
                  <Input
                    id="discount"
                    type="number"
                    min="0"
                    max="100"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                    placeholder="e.g., 20"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {/* Color Variants Section */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label>Color Variants *</Label>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={handleAddColorVariant}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Color
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {colorVariants.map((variant) => (
                      <div key={variant.id} className="border rounded-lg p-4 relative">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2"
                          onClick={() => handleRemoveColorVariant(variant.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <Label>Color Name *</Label>
                            <Input
                              value={variant.name}
                              onChange={(e) => handleColorVariantChange(variant.id, 'name', e.target.value)}
                              placeholder="e.g., Black, Red, Blue"
                              required
                            />
                          </div>
                          <div>
                            <Label>Hex Code (Optional)</Label>
                            <Input
                              value={variant.hexCode}
                              onChange={(e) => handleColorVariantChange(variant.id, 'hexCode', e.target.value)}
                              placeholder="#000000"
                            />
                          </div>
                        </div>
                        
                        {/* Main Image Upload */}
                        <div className="mb-4">
                          <Label>Main Product Image *</Label>
                          <div className="mt-2">
                            <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors">
                              <div className="flex flex-col items-center">
                                <Upload className="h-8 w-8 text-gray-400 mb-2" />
                                <span className="text-sm text-gray-600">Click to upload main image</span>
                                <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 2MB</span>
                              </div>
                              <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => handleFileUpload(variant.id, 'main', e)}
                                required={!product && !variant.mainImage}
                              />
                            </label>
                          </div>
                          
                          {/* Main Image Preview */}
                          {variant.mainImage && (
                            <div className="mt-2">
                              <Label>Main Image Preview</Label>
                              <div className="relative mt-2 w-full h-32 border rounded-lg overflow-hidden bg-gray-50">
                                <ImageWithFallback
                                  src={variant.mainImage}
                                  alt="Main preview"
                                  className="w-full h-full object-contain"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon"
                                  className="absolute top-2 right-2"
                                  onClick={() => handleColorVariantChange(variant.id, 'mainImage', '')}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* Gallery Images Upload */}
                        <div>
                          <Label>Gallery Images</Label>
                          <p className="text-sm text-gray-500 mb-2">Add more images to show in the product gallery</p>
                          
                          <div className="mt-2">
                            <label className="flex items-center justify-center w-full px-4 py-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors">
                              <div className="flex flex-col items-center">
                                <Plus className="h-6 w-6 text-gray-400 mb-1" />
                                <span className="text-sm text-gray-600">Add gallery images</span>
                                <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 2MB</span>
                              </div>
                              <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => handleFileUpload(variant.id, 'gallery', e)}
                              />
                            </label>
                          </div>
                          
                          {/* Gallery Images Grid */}
                          {variant.galleryImages.length > 0 && (
                            <div className="grid grid-cols-3 gap-3 mt-4">
                              {variant.galleryImages.map((img, index) => (
                                <div key={index} className="relative aspect-square border-2 rounded-lg overflow-hidden bg-gray-50">
                                  <img
                                    src={img}
                                    alt={`Gallery ${index + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveGalleryImage(variant.id, index)}
                                    className="absolute top-2 right-2 h-8 w-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all z-10"
                                  >
                                    <X className="h-5 w-5" />
                                  </button>
                                  <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                                    Image {index + 1}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Badges and Status */}
            <div className="border-t pt-6">
              <Label>Product Badges & Status</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.isNew}
                    onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">New Arrival (Badge)</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.isBestSeller}
                    onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">Best Seller</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.isDealOfDay}
                    onChange={(e) => setFormData({ ...formData, isDealOfDay: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">Deal of Day</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.isNewArrival}
                    onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">Show in New Arrivals</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">In Stock</span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onBack}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : (product ? 'Update Product' : 'Create Product')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}