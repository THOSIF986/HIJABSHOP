import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-925ede61/health", (c) => {
  return c.json({ status: "ok" });
});

// Admin Authentication
app.post("/make-server-925ede61/admin/login", async (c) => {
  try {
    const { username, password } = await c.req.json();
    
    // Simple admin credentials (in production, use proper hashing)
    const adminUser = "admin";
    const adminPass = "bushra2025";
    
    if (username === adminUser && password === adminPass) {
      return c.json({ 
        success: true, 
        token: "admin-session-token",
        message: "Login successful" 
      });
    }
    
    return c.json({ success: false, message: "Invalid credentials" }, 401);
  } catch (error) {
    console.log("Admin login error:", error);
    return c.json({ success: false, message: `Login error: ${error}` }, 500);
  }
});

// Get all products
app.get("/make-server-925ede61/admin/products", async (c) => {
  try {
    const products = await kv.getByPrefix("product:");
    return c.json({ success: true, products: products || [] });
  } catch (error) {
    console.log("Error fetching products:", error);
    return c.json({ success: false, message: `Error fetching products: ${error}` }, 500);
  }
});

// Create product
app.post("/make-server-925ede61/admin/products", async (c) => {
  try {
    const product = await c.req.json();
    const productId = `product:${Date.now()}`;
    
    // Validate required fields
    if (!product.name) {
      return c.json({ success: false, message: "Product name is required" }, 400);
    }
    
    if (!product.price) {
      return c.json({ success: false, message: "Product price is required" }, 400);
    }
    
    if (!product.image) {
      return c.json({ success: false, message: "Product image is required" }, 400);
    }
    
    await kv.set(productId, { ...product, id: productId, createdAt: new Date().toISOString() });
    return c.json({ success: true, message: "Product created successfully", productId });
  } catch (error) {
    console.log("Error creating product:", error);
    return c.json({ success: false, message: `Error creating product: ${error.message || error}` }, 500);
  }
});

// Update product
app.put("/make-server-925ede61/admin/products/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(id);
    
    if (!existing) {
      return c.json({ success: false, message: "Product not found" }, 404);
    }
    
    await kv.set(id, { ...existing, ...updates, updatedAt: new Date().toISOString() });
    return c.json({ success: true, message: "Product updated successfully" });
  } catch (error) {
    console.log("Error updating product:", error);
    return c.json({ success: false, message: `Error updating product: ${error}` }, 500);
  }
});

// Delete product
app.delete("/make-server-925ede61/admin/products/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(id);
    return c.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.log("Error deleting product:", error);
    return c.json({ success: false, message: `Error deleting product: ${error}` }, 500);
  }
});

// Get all orders
app.get("/make-server-925ede61/admin/orders", async (c) => {
  try {
    const orders = await kv.getByPrefix("order:");
    return c.json({ success: true, orders: orders || [] });
  } catch (error) {
    console.log("Error fetching orders:", error);
    return c.json({ success: false, message: `Error fetching orders: ${error}` }, 500);
  }
});

// Create order (from store frontend)
app.post("/make-server-925ede61/orders", async (c) => {
  try {
    const order = await c.req.json();
    const orderId = `order:${Date.now()}`;
    await kv.set(orderId, { 
      ...order, 
      id: orderId, 
      status: "pending",
      createdAt: new Date().toISOString() 
    });
    return c.json({ success: true, message: "Order created successfully", orderId });
  } catch (error) {
    console.log("Error creating order:", error);
    return c.json({ success: false, message: `Error creating order: ${error}` }, 500);
  }
});

// Update order status
app.put("/make-server-925ede61/admin/orders/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(id);
    
    if (!existing) {
      return c.json({ success: false, message: "Order not found" }, 404);
    }
    
    await kv.set(id, { ...existing, ...updates, updatedAt: new Date().toISOString() });
    return c.json({ success: true, message: "Order updated successfully" });
  } catch (error) {
    console.log("Error updating order:", error);
    return c.json({ success: false, message: `Error updating order: ${error}` }, 500);
  }
});

// Get all customers
app.get("/make-server-925ede61/admin/customers", async (c) => {
  try {
    const customers = await kv.getByPrefix("customer:");
    return c.json({ success: true, customers: customers || [] });
  } catch (error) {
    console.log("Error fetching customers:", error);
    return c.json({ success: false, message: `Error fetching customers: ${error}` }, 500);
  }
});

// Create/Update customer
app.post("/make-server-925ede61/customers", async (c) => {
  try {
    const customer = await c.req.json();
    const customerId = `customer:${customer.email}`;
    const existing = await kv.get(customerId);
    
    if (existing) {
      await kv.set(customerId, { ...existing, ...customer, updatedAt: new Date().toISOString() });
    } else {
      await kv.set(customerId, { ...customer, id: customerId, createdAt: new Date().toISOString() });
    }
    
    return c.json({ success: true, message: "Customer saved successfully" });
  } catch (error) {
    console.log("Error saving customer:", error);
    return c.json({ success: false, message: `Error saving customer: ${error}` }, 500);
  }
});

// Get all coupons
app.get("/make-server-925ede61/admin/coupons", async (c) => {
  try {
    const coupons = await kv.getByPrefix("coupon:");
    return c.json({ success: true, coupons: coupons || [] });
  } catch (error) {
    console.log("Error fetching coupons:", error);
    return c.json({ success: false, message: `Error fetching coupons: ${error}` }, 500);
  }
});

// Create coupon
app.post("/make-server-925ede61/admin/coupons", async (c) => {
  try {
    const coupon = await c.req.json();
    const couponId = `coupon:${coupon.code}`;
    await kv.set(couponId, { ...coupon, id: couponId, createdAt: new Date().toISOString() });
    return c.json({ success: true, message: "Coupon created successfully" });
  } catch (error) {
    console.log("Error creating coupon:", error);
    return c.json({ success: false, message: `Error creating coupon: ${error}` }, 500);
  }
});

// Delete coupon
app.delete("/make-server-925ede61/admin/coupons/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(id);
    return c.json({ success: true, message: "Coupon deleted successfully" });
  } catch (error) {
    console.log("Error deleting coupon:", error);
    return c.json({ success: false, message: `Error deleting coupon: ${error}` }, 500);
  }
});

// Get all reviews
app.get("/make-server-925ede61/admin/reviews", async (c) => {
  try {
    const reviews = await kv.getByPrefix("review:");
    return c.json({ success: true, reviews: reviews || [] });
  } catch (error) {
    console.log("Error fetching reviews:", error);
    return c.json({ success: false, message: `Error fetching reviews: ${error}` }, 500);
  }
});

// Get analytics/dashboard stats
app.get("/make-server-925ede61/admin/analytics", async (c) => {
  try {
    const products = await kv.getByPrefix("product:");
    const orders = await kv.getByPrefix("order:");
    const customers = await kv.getByPrefix("customer:");
    const reviews = await kv.getByPrefix("review:");
    
    const totalRevenue = (orders || []).reduce((sum: number, order: any) => {
      return sum + (order.total || 0);
    }, 0);
    
    const recentOrders = (orders || [])
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10);
    
    return c.json({ 
      success: true, 
      analytics: {
        totalProducts: (products || []).length,
        totalOrders: (orders || []).length,
        totalCustomers: (customers || []).length,
        totalRevenue,
        totalReviews: (reviews || []).length,
        recentOrders
      }
    });
  } catch (error) {
    console.log("Error fetching analytics:", error);
    return c.json({ success: false, message: `Error fetching analytics: ${error}` }, 500);
  }
});

// Custom Design Requests
// Get all custom design requests
app.get("/make-server-925ede61/admin/custom-designs", async (c) => {
  try {
    const designs = await kv.getByPrefix("custom-design:");
    return c.json({ success: true, designs: designs || [] });
  } catch (error) {
    console.log("Error fetching custom designs:", error);
    return c.json({ success: false, message: `Error fetching custom designs: ${error}` }, 500);
  }
});

// Submit custom design request (from frontend)
app.post("/make-server-925ede61/custom-designs", async (c) => {
  try {
    const design = await c.req.json();
    const designId = `custom-design:${Date.now()}`;
    await kv.set(designId, { 
      ...design, 
      id: designId, 
      status: "pending",
      createdAt: new Date().toISOString() 
    });
    return c.json({ success: true, message: "Custom design request submitted successfully", designId });
  } catch (error) {
    console.log("Error submitting custom design:", error);
    return c.json({ success: false, message: `Error submitting custom design: ${error}` }, 500);
  }
});

// Update custom design status
app.put("/make-server-925ede61/admin/custom-designs/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(id);
    
    if (!existing) {
      return c.json({ success: false, message: "Custom design not found" }, 404);
    }
    
    await kv.set(id, { ...existing, ...updates, updatedAt: new Date().toISOString() });
    return c.json({ success: true, message: "Custom design updated successfully" });
  } catch (error) {
    console.log("Error updating custom design:", error);
    return c.json({ success: false, message: `Error updating custom design: ${error}` }, 500);
  }
});

// Delete custom design
app.delete("/make-server-925ede61/admin/custom-designs/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(id);
    return c.json({ success: true, message: "Custom design deleted successfully" });
  } catch (error) {
    console.log("Error deleting custom design:", error);
    return c.json({ success: false, message: `Error deleting custom design: ${error}` }, 500);
  }
});

// Hero Images Management
// Get all hero images
app.get("/make-server-925ede61/hero-images", async (c) => {
  try {
    const heroImages = await kv.getByPrefix("hero-image:");
    return c.json({ success: true, heroImages: heroImages || [] });
  } catch (error) {
    console.log("Error fetching hero images:", error);
    return c.json({ success: false, message: `Error fetching hero images: ${error}` }, 500);
  }
});

// Get active hero image
app.get("/make-server-925ede61/hero-images/active", async (c) => {
  try {
    const heroImages = await kv.getByPrefix("hero-image:");
    const activeImage = heroImages?.find(img => img.isActive);
    return c.json({ success: true, heroImage: activeImage || null });
  } catch (error) {
    console.log("Error fetching active hero image:", error);
    return c.json({ success: false, message: `Error fetching active hero image: ${error}` }, 500);
  }
});

// Create hero image
app.post("/make-server-925ede61/hero-images", async (c) => {
  try {
    const heroImage = await c.req.json();
    const imageId = `hero-image:${Date.now()}`;
    
    // Validate required fields
    if (!heroImage.imageUrl) {
      return c.json({ success: false, message: "Image URL is required" }, 400);
    }
    
    await kv.set(imageId, { 
      ...heroImage, 
      id: imageId, 
      isActive: false,
      createdAt: new Date().toISOString() 
    });
    return c.json({ success: true, message: "Hero image created successfully", imageId });
  } catch (error) {
    console.log("Error creating hero image:", error);
    return c.json({ success: false, message: `Error creating hero image: ${error.message || error}` }, 500);
  }
});

// Update hero image
app.put("/make-server-925ede61/hero-images/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(id);
    
    if (!existing) {
      return c.json({ success: false, message: "Hero image not found" }, 404);
    }
    
    await kv.set(id, { ...existing, ...updates, updatedAt: new Date().toISOString() });
    return c.json({ success: true, message: "Hero image updated successfully" });
  } catch (error) {
    console.log("Error updating hero image:", error);
    return c.json({ success: false, message: `Error updating hero image: ${error}` }, 500);
  }
});

// Delete hero image
app.delete("/make-server-925ede61/hero-images/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(id);
    return c.json({ success: true, message: "Hero image deleted successfully" });
  } catch (error) {
    console.log("Error deleting hero image:", error);
    return c.json({ success: false, message: `Error deleting hero image: ${error}` }, 500);
  }
});

// Set hero image as active
app.post("/make-server-925ede61/hero-images/:id/activate", async (c) => {
  try {
    const id = c.req.param("id");
    const heroImage = await kv.get(id);
    
    if (!heroImage) {
      return c.json({ success: false, message: "Hero image not found" }, 404);
    }
    
    // Deactivate all other hero images
    const allHeroImages = await kv.getByPrefix("hero-image:");
    if (allHeroImages) {
      for (const img of allHeroImages) {
        await kv.set(img.id, { ...img, isActive: false });
      }
    }
    
    // Activate the selected image
    await kv.set(id, { ...heroImage, isActive: true, updatedAt: new Date().toISOString() });
    return c.json({ success: true, message: "Hero image activated successfully" });
  } catch (error) {
    console.log("Error activating hero image:", error);
    return c.json({ success: false, message: `Error activating hero image: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);