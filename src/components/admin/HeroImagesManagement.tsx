import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Trash2, Plus, Image as ImageIcon, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import { compressImage, validateImage } from '../../utils/imageUtils';

interface HeroImage {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  isActive: boolean;
  createdAt: string;
}

const HERO_IMAGES_KEY = 'hero-images';

export default function HeroImagesManagement() {
  const [heroImages, setHeroImages] = useState<HeroImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string>('');

  const [formData, setFormData] = useState<Partial<HeroImage>>({
    imageUrl: '',
    title: '',
    subtitle: '',
    buttonText: 'Shop Collection',
    buttonLink: '#',
    isActive: false
  });

  useEffect(() => {
    fetchHeroImages();
  }, []);

  const fetchHeroImages = () => {
    try {
      const storedImages = localStorage.getItem(HERO_IMAGES_KEY);
      if (storedImages) {
        setHeroImages(JSON.parse(storedImages));
      } else {
        setHeroImages([]);
      }
    } catch (error) {
      console.error('Error fetching hero images from localStorage:', error);
      toast.error('Failed to load hero images');
      setHeroImages([]);
    } finally {
      setLoading(false);
    }
  };

  const saveHeroImagesToStorage = (images: HeroImage[]) => {
    try {
      localStorage.setItem(HERO_IMAGES_KEY, JSON.stringify(images));
      return true;
    } catch (error) {
      console.error('Error saving hero images to localStorage:', error);
      toast.error('Failed to save hero images');
      return false;
    }
  };

  const handleImageUpload = async (e: { target: { files: FileList | null; value: string } }) => {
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
      const compressedImage = await compressImage(file, 0.8, 1920);
      
      setUploadedImage(compressedImage);
      setFormData({ ...formData, imageUrl: compressedImage });
      
      toast.success('Image processed successfully');
    } catch (error) {
      console.error('Error processing image:', error);
      toast.error('Failed to process image');
    }
    
    e.target.value = '';
  };

  const handleRemoveUploadedImage = () => {
    setUploadedImage('');
    setFormData({ ...formData, imageUrl: '' });
  };

  const handleSaveHeroImage = () => {
    if (!formData.imageUrl) {
      toast.error('Please upload an image');
      return;
    }

    setSaving(true);
    try {
      const newHeroImage: HeroImage = {
        id: `hero-${Date.now()}`,
        imageUrl: formData.imageUrl,
        title: formData.title || 'Hero Image',
        subtitle: formData.subtitle || '',
        buttonText: formData.buttonText || 'Shop Collection',
        buttonLink: formData.buttonLink || '#',
        isActive: heroImages.length === 0, // First image is active by default
        createdAt: new Date().toISOString()
      };

      const updatedImages = [...heroImages, newHeroImage];
      const success = saveHeroImagesToStorage(updatedImages);
      
      if (success) {
        setHeroImages(updatedImages);
        toast.success('Hero image added successfully');
        resetForm();
      }
    } catch (error: any) {
      console.error('Error saving hero image:', error);
      toast.error(`Failed to save hero image: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteHeroImage = (id: string) => {
    if (!confirm('Are you sure you want to delete this hero image?')) return;

    try {
      const updatedImages = heroImages.filter(image => image.id !== id);
      const success = saveHeroImagesToStorage(updatedImages);
      
      if (success) {
        setHeroImages(updatedImages);
        toast.success('Hero image deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting hero image:', error);
      toast.error('Failed to delete hero image');
    }
  };

  const resetForm = () => {
    setFormData({
      imageUrl: '',
      title: '',
      subtitle: '',
      buttonText: 'Shop Collection',
      buttonLink: '#',
      isActive: false
    });
    setUploadedImage('');
    setShowAddForm(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading hero images...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl">Hero Images</h2>
          <p className="text-gray-600 mt-1">Manage home page hero/banner images</p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-rose-600 hover:bg-rose-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Hero Image
        </Button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Hero Image</CardTitle>
            <CardDescription>
              Add a new hero image for the home page
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Image Upload Section */}
            <div>
              <Label>Hero Image *</Label>
              <div className="mt-2">
                {!uploadedImage ? (
                  <label className="flex items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-rose-500 transition-colors">
                    <div className="text-center">
                      <Upload className="h-12 w-12 mx-auto text-gray-400" />
                      <p className="mt-2 text-sm text-gray-600">Click to upload image</p>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 50MB</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="relative">
                    <img
                      src={uploadedImage}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg border"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=Image+Not+Available';
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleRemoveUploadedImage}
                      className="absolute top-2 right-2 h-8 w-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all z-10"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSaveHeroImage}
                disabled={saving}
                className="bg-rose-600 hover:bg-rose-700"
              >
                {saving ? 'Adding...' : 'Add Image'}
              </Button>
              <Button
                onClick={resetForm}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Hero Images List */}
      <div className="grid md:grid-cols-2 gap-6">
        {heroImages.length === 0 ? (
          <Card className="col-span-2">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <ImageIcon className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-600">No hero images yet</p>
              <p className="text-sm text-gray-500 mt-1">Click "Add Hero Image" to create your first hero image</p>
            </CardContent>
          </Card>
        ) : (
          heroImages.map((image) => (
            <Card key={image.id} className={image.isActive ? 'border-2 border-rose-600' : ''}>
              <CardContent className="p-4">
                <div className="relative">
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    className="w-full h-48 object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=Image+Not+Found';
                    }}
                  />
                  {image.isActive && (
                    <div className="absolute top-2 right-2 bg-rose-600 text-white px-2 py-1 rounded text-xs">
                      Active
                    </div>
                  )}
                  {/* Remove button on image */}
                  <button
                    onClick={() => handleDeleteHeroImage(image.id)}
                    className="absolute top-2 left-2 h-8 w-8 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all z-10 opacity-70 hover:opacity-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-2">
                  <h3 className="text-lg">{image.title}</h3>
                  {image.subtitle && (
                    <p className="text-sm text-gray-600 line-clamp-2">{image.subtitle}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}