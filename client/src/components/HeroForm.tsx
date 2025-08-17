"use client";
import { useState } from "react";
import api from "@/lib/api";
import { useRouter } from "next/navigation";

export default function HeroForm({ hero }: { hero?: any }) {
  const router = useRouter();
  const [form, setForm] = useState({
    nickname: hero?.nickname || "",
    real_name: hero?.real_name || "",
    origin_description: hero?.origin_description || "",
    superpowers: hero?.superpowers || "",
    catch_phrase: hero?.catch_phrase || "",
  });
  const [images, setImages] = useState<FileList | null>(null);
  const [existingImages, setExistingImages] = useState(hero?.images || []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDeleteImage = async (imageId: number) => {
    const confirmed = window.confirm("Are you sure you want to delete this image?");
    if (confirmed) {
      try {
        await api.delete(`/heroes/image/${imageId}`);
        setExistingImages(existingImages.filter((img: any) => img.id !== imageId));
      } catch (error) {
        alert("Failed to delete image");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (images) {
      Array.from(images).forEach((file) => data.append("images", file));
    }

    if (hero) {
      await api.put(`/heroes/${hero.id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } else {
      await api.post("/heroes", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    router.push("/heroes");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label className="form-label">Nickname</label>
        <input 
          type="text" 
          name="nickname" 
          value={form.nickname} 
          onChange={handleChange} 
          className="form-input"
          required
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Real Name</label>
        <input 
          type="text" 
          name="real_name" 
          value={form.real_name} 
          onChange={handleChange} 
          className="form-input"
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Origin Description</label>
        <textarea 
          name="origin_description" 
          value={form.origin_description} 
          onChange={handleChange} 
          className="form-textarea"
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Superpowers</label>
        <input 
          type="text" 
          name="superpowers" 
          value={form.superpowers} 
          onChange={handleChange} 
          className="form-input"
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Catch Phrase</label>
        <input 
          type="text" 
          name="catch_phrase" 
          value={form.catch_phrase} 
          onChange={handleChange} 
          className="form-input"
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Images</label>
        
        {hero && existingImages.length > 0 && (
          <div className="mb-4">
            <p className="form-label">Current Images:</p>
            <div className="grid grid-3 gap-4">
              {existingImages.map((img: any) => (
                <div key={img.id} className="relative">
                  <img
                    src={`http://localhost:3001/uploads/${img.url}`}
                    alt="hero"
                    className="hero-detail-image"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(img.id)}
                    className="btn btn-danger"
                    style={{ marginTop: '8px', width: '100%' }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <input 
          type="file" 
          multiple 
          onChange={(e) => setImages(e.target.files)} 
          className="form-input"
        />
      </div>
      
      <button type="submit" className="btn btn-success">
        {hero ? "Update Hero" : "Create Hero"}
      </button>
    </form>
  );
}