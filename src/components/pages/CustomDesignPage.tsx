import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Palette, Upload, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

export default function CustomDesignPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    designType: '',
    fabricType: '',
    color: '',
    size: '',
    quantity: '1',
    description: '',
    referenceImage: '',
    budget: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.email || !formData.phone || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-925ede61/custom-designs`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            status: 'pending',
            submittedAt: new Date().toISOString(),
          }),
        }
      );

      if (response.ok) {
        toast.success('Your custom design request has been submitted successfully!');
        setFormData({
          customerName: '',
          email: '',
          phone: '',
          designType: '',
          fabricType: '',
          color: '',
          size: '',
          quantity: '1',
          description: '',
          referenceImage: '',
          budget: '',
        });
      } else {
        throw new Error('Failed to submit request');
      }
    } catch (error) {
      console.error('Error submitting custom design:', error);
      toast.error('Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="h-10 w-10" />
            <h1 className="text-4xl md:text-5xl">Custom Design Request</h1>
          </div>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Bring your vision to life! Tell us about your dream hijab design and we'll make it happen
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Submit Your Design Request</CardTitle>
              <CardDescription>
                Fill out the form below with as much detail as possible. Our team will review your request and get back to you within 24-48 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg">Contact Information</h3>
                  
                  <div>
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                      id="customerName"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXXXXXXX"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Design Details */}
                <div className="space-y-4 border-t pt-6">
                  <h3 className="text-lg">Design Specifications</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="designType">Design Type</Label>
                      <Select value={formData.designType} onValueChange={(value) => setFormData({ ...formData, designType: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select design type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="plain">Plain/Solid</SelectItem>
                          <SelectItem value="printed">Printed Pattern</SelectItem>
                          <SelectItem value="embroidered">Embroidered</SelectItem>
                          <SelectItem value="lace">Lace Detail</SelectItem>
                          <SelectItem value="custom">Custom Design</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="fabricType">Fabric Type</Label>
                      <Select value={formData.fabricType} onValueChange={(value) => setFormData({ ...formData, fabricType: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select fabric" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cotton">Cotton</SelectItem>
                          <SelectItem value="georgette">Georgette</SelectItem>
                          <SelectItem value="jersey">Jersey</SelectItem>
                          <SelectItem value="chiffon">Chiffon</SelectItem>
                          <SelectItem value="satin">Satin</SelectItem>
                          <SelectItem value="silk">Silk</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="color">Preferred Color(s)</Label>
                      <Input
                        id="color"
                        value={formData.color}
                        onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                        placeholder="e.g., Navy Blue, Rose Gold"
                      />
                    </div>

                    <div>
                      <Label htmlFor="size">Size</Label>
                      <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard (180x70cm)</SelectItem>
                          <SelectItem value="large">Large (200x80cm)</SelectItem>
                          <SelectItem value="custom">Custom Size</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        placeholder="1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="budget">Budget Range (₹)</Label>
                      <Input
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="e.g., 2000-3000"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Design Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe your design idea in detail... Include any specific patterns, embellishments, or special requirements."
                      rows={6}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="referenceImage">Reference Image URL (Optional)</Label>
                    <Input
                      id="referenceImage"
                      value={formData.referenceImage}
                      onChange={(e) => setFormData({ ...formData, referenceImage: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Paste a URL to an image that shows your design inspiration
                    </p>
                    {formData.referenceImage && (
                      <div className="mt-2 border rounded-lg overflow-hidden">
                        <img
                          src={formData.referenceImage}
                          alt="Reference"
                          className="w-full h-48 object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    size="lg"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Design Request
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">📧</div>
                <h3 className="text-sm mb-1">Quick Response</h3>
                <p className="text-xs text-gray-600">We'll respond within 24-48 hours</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">🎨</div>
                <h3 className="text-sm mb-1">Expert Designers</h3>
                <p className="text-xs text-gray-600">Skilled team to bring your vision to life</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">✨</div>
                <h3 className="text-sm mb-1">Quality Guaranteed</h3>
                <p className="text-xs text-gray-600">Premium materials and craftsmanship</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
